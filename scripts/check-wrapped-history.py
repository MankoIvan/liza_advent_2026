"""Verify the additional Wrapped scenes against the local Git history, without chat logs."""
from datetime import datetime
from io import BytesIO
import json
from pathlib import Path
import re
import subprocess
from tempfile import TemporaryDirectory
from zipfile import ZipFile
from zoneinfo import ZoneInfo

repo = Path(__file__).resolve().parents[1]
wrapped = repo / 'src/components/AdventWrapped'
baseline = 'b22cd54b6f6560db781652aecc5ab373f678d410'


def git(*args):
    return subprocess.check_output(['git', *args], cwd=repo)


def opening_margin(revision, date):
    commit = git('show', '-s', '--format=%cI', revision).decode().strip()
    opening = datetime(2026, 12, date, tzinfo=ZoneInfo('Europe/Moscow'))
    margin = opening - datetime.fromisoformat(commit)
    calendar = git('show', revision + ':src/calendar/days.ts').decode()
    game = re.findall(r"game: '(\w+)'", calendar)[date - 17]
    registry = git('show', revision + ':src/games/registry.ts').decode()
    titles = dict(re.findall(r"  (\w+): \{\n    title: '([^']+)'", registry))
    return dict(game=titles[game], date=date, seconds=int(margin.total_seconds()))


def test_count():
    # Keep historical tests isolated from the working tree and the active Playwright suite.
    research = repo / 'research'
    research.mkdir(exist_ok=True)
    archive = git('archive', '--format=zip', baseline, 'src', 'tests', 'book_quiz.md',
                  'playwright.config.ts', 'package.json')
    with TemporaryDirectory(dir=research) as folder:
        with ZipFile(BytesIO(archive)) as files:
            files.extractall(folder)
        cli = repo / 'node_modules/@playwright/test/cli.js'
        listing = subprocess.check_output(['node', cli, 'test', '--list'], cwd=folder, text=True)
    return int(re.search(r'Total: (\d+) tests in \d+ files', listing)[1])


changes = [opening_margin(revision, day) for revision, day in [
    ('1103b50', 21), ('571eb37', 24), ('e563cc9', 28), ('1e99c7c', 23),
]]
actual = dict(testCount=test_count(), changes=changes)
if actual != json.loads((wrapped / 'history.json').read_text()):
    raise ValueError(f'Wrapped history mismatch: {actual}')

for name, source in {
    'first-soap': 'd8da519^:src/games/snake/assets/soap.jpg',
    'first-pingui': 'd8da519^:src/games/snake/assets/pingui.jpg',
    'bullfinch': '0481948^:src/assets/welcome-postcard.jpg',
}.items():
    if (wrapped / 'art' / (name + '.jpg')).read_bytes() != git('show', source):
        raise ValueError(f'Historical picture mismatch: {source}')
print('Verified', actual, 'and 3 historical pictures')
