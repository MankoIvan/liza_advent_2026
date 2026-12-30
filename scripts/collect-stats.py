"""Frozen December 2026 study. Python >=3.11, Pillow, zstandard (or system libzstd).
Reads SQLite/rollouts and git objects locally. No log text is interpreted as code.
"""
import argparse
import ctypes
import ctypes.util
from collections import Counter, defaultdict
from datetime import datetime, timezone
from hashlib import sha256
from io import BytesIO
import json
import mimetypes
import os
from pathlib import Path
import re
import sqlite3
import subprocess
from zoneinfo import ZoneInfo
from PIL import Image

cli = argparse.ArgumentParser(description=__doc__)
cli.add_argument('--write-public',action='store_true',help='Regenerate reviewed aggregates only')
cli.add_argument('--repo', type=Path, default=Path.cwd())
cli.add_argument('--codex', type=Path, default=Path.home()/'.codex')
cli.add_argument('--chatgpt', type=Path, default=Path('wrapped/advent_chatgpt_reconstruction_2026.json'))
args = cli.parse_args()
os.umask(0o077)
repo, home = args.repo.resolve(), args.codex.resolve()
chatfile = args.chatgpt.resolve()
os.chdir(repo)
root = Path('research')
base = 'b22cd54'
moscow = ZoneInfo('Europe/Moscow')
cutoff = datetime(2026,12,30,21,tzinfo=moscow)


def git(*args):
    return subprocess.check_output(['git', '-c', 'core.quotePath=false', *args])


def read(path, rev=base):
    return git('show', rev+':'+path).decode()


def save(name, value):
    (root/(name+'.json')).write_text(json.dumps(value, ensure_ascii=False, indent=2)+'\n')


for probe in ['research/inputs/x', 'wrapped/x']:
    git('check-ignore', probe)
(root/'inputs').mkdir(parents=True, exist_ok=True)
copy = root/'inputs'/chatfile.name
if not copy.exists():
    copy.write_bytes(chatfile.read_bytes())
assert copy.read_bytes() == chatfile.read_bytes()
chat = json.loads(copy.read_text())
metrics, timeline, quotes = {}, [], []


def metric(key, value, unit, source, method, scope, limit='', confidence='exact'):
    metrics[key] = dict(value=value, unit=unit, references=source, method=method, scope=scope,
                        limits=limit, confidence=confidence if value is not None else 'unavailable')


def event(uid, source, time, category, topic, actor, description, ref, evidence, confidence='high',
          links=None, displayed=None):
    local = time.astimezone(moscow) if time else None
    item = dict(id=uid, source=source, timestamp_utc=time.astimezone(timezone.utc).isoformat() if time else None,
                precision='instant' if time else 'displayed_day' if displayed else 'unknown',
                date_moscow=local.date().isoformat() if time else None, date_as_displayed=displayed,
                hour_moscow=local.hour if time else None, category=category, topic=topic, actor=actor,
                description=description, reference=ref, evidence=evidence, confidence=confidence, links=links or [])
    timeline.append(item)
    return item


def group(f):
    if 'lock.json' in f: return 'lock'
    if Path(f).suffix in ('.jpg','.png','.svg','.webp','.mp4','.wav','.jpeg'): return 'assets'
    if f.startswith('tests/'): return 'tests'
    if f.startswith('src/'): return 'source'
    if f.endswith('.md'): return 'docs'
    if f.startswith('motion-comic/'): return 'film'
    return 'config'


# Original baseline and all local refs at the research cut. No working tree edits in LOC.
head = git('rev-parse',base).decode().strip()
refs = git('for-each-ref','--format=%(refname) %(objectname)').decode().splitlines()
hashes = git('rev-list','--reverse','--topo-order','--all',head).decode().split()
commits, touches, groupstats, versions, schedule = [], defaultdict(list), defaultdict(Counter), {}, defaultdict(list)
authors, committers, deps = {}, {}, []
for sha in hashes:
    at, ct, author, committer, title, parents = git('show','-s','--format=%aI%x09%cI%x09%an <%ae>%x09%cn <%ce>%x09%s%x09%P',sha).decode().rstrip('\n').split('\t')
    dt = datetime.fromisoformat(ct).astimezone(moscow)
    if dt >= cutoff and sha != head: continue
    parent = [parents.split()[0]] if parents else []
    rev = sha[:7]
    uid = 'git-'+rev
    actor = authors.setdefault(author,'author-'+str(len(authors)+1))
    by = committers.setdefault(committer,'committer-'+str(len(committers)+1))
    changes = {}
    for row in git('diff-tree','--root','-r','--no-commit-id','--no-renames','--name-status',*parent,sha).decode().splitlines():
        status, f = row.split('\t')
        touches[f].append(uid)
        changes[f] = dict(status=status, group=group(f))
        groupstats[group(f)][status] += 1
        if status != 'D' and group(f)=='assets':
            versions[f,git('rev-parse',sha+':'+f).decode().strip()] = rev
        if f=='package.json' and status!='D':
            p=json.loads(read(f,sha))
            deps.append(dict(commit=uid,dependencies=p['dependencies'],dev=p['devDependencies']))
        if f=='src/calendar/days.ts' and status!='D':
            for day,game in re.findall(r"(\d+):\s*\{\s*game: '(\w+)'",read(f,sha)):
                if game=='unavailable' or (game=='memory' and rev=='45cccc0'): continue
                if not schedule[game] or schedule[game][-1]['day']!=int(day):
                    schedule[game].append(dict(day=int(day),ref=uid))
    for row in git('diff-tree','--root','-r','--no-commit-id','--no-renames','--numstat',*parent,sha).decode().splitlines():
        a,d,f=row.split('\t')
        if a!='-' and group(f) not in ('assets','lock'):
            changes[f].update(added=int(a),deleted=int(d))
            groupstats[group(f)].update(added=int(a),deleted=int(d))
    churn=sum(c.get('added',0)+c.get('deleted',0) for c in changes.values() if c['group']=='source')
    e=event(uid,'git',dt,'commit','calendar',actor,title,sha,'commit')
    e.update(author_date=at,committer_date=ct,committer=by,changes=changes,source_churn=churn)
    commits.append((dt,e))
commits.sort(key=lambda c:c[0])
files=git('ls-tree','-r','--name-only',head).decode().splitlines()
code={f:read(f) for f in files if group(f)=='source' and f.endswith(('.ts','.tsx','.css')) and not f.endswith('.d.ts')}
loc={f:sum(bool(line.strip()) for line in body.splitlines()) for f,body in code.items()}
days=code['src/calendar/days.ts']
order=re.findall(r"game: '(\w+)'",days)
registry=code['src/games/registry.ts']
titles=dict(re.findall(r"  (\w+): \{\n    title: '([^']+)'",registry))
arts=['src/games/'+f for f in re.findall(r"new URL\('./(.*?\.(?:jpg|png))'",registry)]
assert len(set(order))==15 and len(set(arts))==30 and set(arts)<=set(files)
calendar=Counter(d.day for d,e in commits if d.month==12)
night=[(d,e) for d,e in commits if d.hour<6]
peak=max(calendar,key=calendar.get)
last=max(night,key=lambda pair:pair[0].time())
morning=[(d,e) for d,e in commits if 6<=d.hour<12]
best=max(commits,key=lambda pair:pair[1]['source_churn'])[1]
freq=max(touches,key=lambda f:len(touches[f]))
span={d:round((max(t)-min(t)).total_seconds()/60,2) for d in calendar
      if (t:=[dt for dt,e in commits if dt.day==d])}
game_loc={g:sum(n for f,n in loc.items() if f.startswith('src/games/'+g+'/')) for g in order}
for key,val,unit,method in [
    ('commits',len(commits),'commits','rev-list --all, unique SHA'),('actors',[len(authors),len(committers)],'identities','distinct author / committer'),
    ('first_commit',commits[0][0].isoformat(),'MSK','min committer date'),('active_git',len(calendar),'days','distinct December MSK dates'),
    ('diff',groupstats,'paths & lines','A/M/D events, no renames, first parent. No asset or lock lines'),
    ('unique_paths',len(touches),'paths','union of changed paths'),('tracked',len(files),'paths','ls-tree'),
    ('bytes',sum(int(r.split()[3]) for r in git('ls-tree','-lr',head).decode().splitlines()),'bytes','tracked blob sizes'),
    ('night',len(night),'commits','00:00–05:59 MSK'),('night_latest',[last[0].isoformat(),last[1]['id']],'MSK','maximum clock time before 06:00'),
    ('earliest_morning',min((d.time().isoformat() for d,e in morning),default=None),'MSK','06:00–11:59 MSK'),
    ('weekday',Counter(d.isoweekday() for d,e in commits),'commits','ISO weekday'),('hour',Counter(d.hour for d,e in commits),'commits','MSK hour'),
    ('december',calendar,'commits','MSK day of month'),('peak',[peak,calendar[peak]],'day, commits','max by count, first if tied'),
    ('longest_git',[max(span,key=span.get),max(span.values())],'day, minutes','span first to last commit, includes breaks'),
    ('largest',[best['id'],best['source_churn']],'commit, lines','max src additions + deletions'),
    ('frequent',[freq,len(touches[freq])],'path, commits','max per path'),('dependencies',deps,'versions','package.json snapshots'),
    ('fixes',[e['id'] for _,e in commits if re.search('Исправить|стабилизировать|Сверять|Проверять ссылку|подогнать',e['description'])],'commits','explicit fixes / test adjustments, manual title selection'),
    ('reworks',['git-'+s for s in '45cccc0 108cee8 fbb9624 0ab086a'.split()],'commits','catalog, pause, rules, finish'),
    ('LOC',sum(loc.values()),'nonblank lines','src TS/TSX/CSS incl comments, no declarations, tests, lock, assets, renderer'),
    ('components',sum(f.endswith('/index.tsx') for f in code),'entry points','component folders including App and games'),
    ('hooks',sorted(set(re.findall(r'function (use[A-Z]\w*)\(', '\n'.join(code.values())))),'names','named custom hook declarations'),
    ('utilities',[f for f in code if f.endswith('.ts') and not re.search('styles|Styles|registry|types|/use[A-Z]|/days',f)],'modules','logic and data .ts except styles, hooks, registry, types and days'),
    ('games',len(order),'games','day IDs matched to registry'),('illustrations',len(arts),'paths','preview + postcard per game'),
    ('game_loc',game_loc,'lines','per game folder, same LOC method'),('coupons',days.count('coupon: '),'tickets','configured coupon fields')]:
    metric(key,val,unit,['git-history.json',base],method,'calendar at '+base,'Local refs only. No deployment time.' if key!='earliest_morning' else 'No commits in this interval.')
# Stash snapshots may survive only as unreachable objects. Never treat them as releases.
scratch = []
for line in git('fsck','--no-progress','--unreachable','--no-reflogs').decode().splitlines():
    if not line.startswith('unreachable commit '):
        continue
    sha = line.split()[-1]
    date, tree, subject = git('show','-s','--format=%cI%x09%T%x09%s',sha).decode().split('\t',2)
    if datetime.fromisoformat(date) >= cutoff:
        continue
    kind = subject.split(':')[0]
    if kind not in ['index on main','WIP on main','On main','untracked files on main']:
        raise ValueError('Check new unreachable history before classifying it')
    scratch.append(dict(hash=sha,date=date,tree=tree,kind=kind))
save('git-history',dict(baseline=head,refs=refs,loc=loc,touches=touches,order=order,schedule=schedule,
                        excludedSnapshots=sorted(scratch,key=lambda r:r['date'])))
metric('unreachable',Counter(r['kind'] for r in scratch),'objects',['git-history.json'],
       'git fsck unreachable commits by stash metadata','local object database','may expire in normal Git GC')

books=re.findall(r'^\|\s*\d+\s*\|\s*(.*?)\s*\|',read('book_quiz.md'),re.M)
bank=[w['title'] for w in chat['read_documents'][0]['works']]
questions=chat['read_documents'][1]['questions']
perfumes=re.findall(r"^  \['(\d+)'",code['src/games/perfume/game.ts'],re.M)
cities=re.findall(r"^  \['([^']+)'",code['src/games/cities/game.ts'],re.M)
review_ids=[q['source_url'].split('-')[-1].split('.')[0] for q in questions]
metric('banks',dict(books=len(books),libraryBooks=len(bank),onlyInDoc=sorted(set(bank)-set(books)),
                    onlyInGame=sorted(set(books)-set(bank)),perfumes=len(perfumes),libraryQuestions=len(questions),
                    matchingPerfumeIDs=len(set(review_ids)&set(perfumes)),cities=len(cities)),'entries',
       ['read_documents','book_quiz.md','src/games/{books,perfume,cities}/game.ts'],
       'readBooks numeric rows, perfume IDs from source URL vs array, city rows','final pools','IDs compare products, not verbatim reviews')
topics=dict(snake_kinder_soap='snake',gift_catch='work',memory_tiles='memory',perfume_quiz='perfume',
            food_dinner='food',food_catching='food',sheep_jump='dreams',sliding_puzzle='fifteen',castle_postcard='fifteen',
            travel_map='cities',book_quiz='books',bookstore='books',cat_search='photo',chandelier_circuit='chandelier',
            plants='plants',piano_simon='melody',decorate_tree='tree')
records=chat['events']
library=chat['asset_inventory']
high=[a for a in library if a['project_relevance']=='high']
assert len({a['asset_id'] for a in library})==len(library)
assert len({e['event_id'] for e in records})==len(records)
checks=[len(records),sum(e['evidence_type']=='visible_verbatim' for e in records),
        sum(e['evidence_type']=='search_quote' for e in records),len(library),len(high),
        sum(a['model_generated'] and a['mime_type'].startswith('image/') for a in high),
        sum(a['topic']=='memory_tiles' and a['mime_type'].startswith('image/') for a in library),len(bank),len(questions)]
for n,m in enumerate(chat['metrics']):
    if n<len(checks): assert checks[n]==m['value'], (m,checks[n])
    metric(m['metric'],m['value'],m.get('unit','unknown'),['inputs/'+copy.name],m.get('method','incomplete'),'ChatGPT reconstruction','No complete archive')
for key in ['concepts_total','reworks_total','max_iterations','hardest_concept','duration','account_hourly_activity']:
    metric('chatgpt_'+key,None,'unknown',['coverage'],'No complete request or generation log','ChatGPT account','Incomplete evidence')
for e in records:
    uid=e['event_id']
    instant=datetime.fromisoformat(e['timestamp_utc']) if e['timestamp_utc'] else None
    row=event(uid,'chatgpt',instant,e['category'],topics.get(e['topic'],e['topic']),e['actor'],
              re.sub(r'https?://\S+','[link]',e['description']),uid,e['evidence_type'],e['project_relevance'],
              e.get('possible_same_action_as'),e['date_as_displayed'])
    if instant: assert row['date_moscow']==e['date_moscow']
    if uid[-3:] in ['041','045','051','059','063','069']:
        assert e['evidence_type']=='visible_verbatim'
        quotes.append(dict(ref=uid,text=e['verbatim_text'].splitlines()[0 if uid!='cgpt-041' else 1],evidence=e['evidence_type']))
first=next(r for r in timeline if r['id']==chat['first_found_explicit_advent_request']['event_id'])
metric('first_idea',first['timestamp_utc'],'UTC',[first['id']],'first explicit recovered mention','ChatGPT','Not the absolute first','calculated')
metric('chatgpt_hours',Counter(e['hour_moscow'] for e in timeline if e['source']=='chatgpt' and e['hour_moscow'] is not None and e['confidence']=='high'),
       'records',['events'],'high, timestamped only','sample only','mixed actors')

# One logical conversation may span multiple files. Use the indexed projection for items,
# not a second copy of the same messages from response_item / item_completed.
def db(name):
    return sqlite3.connect((home/(name+'.sqlite')).as_uri()+'?mode=ro', uri=True)


def unpack(file):
    b=file.read_bytes()
    if file.suffix!='.zst': return b
    try:
        import zstandard
        return zstandard.ZstdDecompressor().decompress(b)
    except ImportError:
        path=ctypes.util.find_library('zstd') or next(Path.home().glob('.cache/codex-runtimes/*/dependencies/native/poppler/poppler/lib/libzstd.1.dylib'))
        lib=ctypes.CDLL(str(path))
        lib.ZSTD_getFrameContentSize.restype=ctypes.c_uint64
        size=lib.ZSTD_getFrameContentSize(b,len(b))
        if size>512*1024**2: raise ValueError('Install zstandard to read this frame')
        out=ctypes.create_string_buffer(size)
        if lib.ZSTD_decompress(out,size,b,len(b))!=size: raise ValueError(file.name)
        return out.raw


state, history = db('state_5'),db('thread_history_1')
threads={}
for tid,cwd,model,source,used,created in state.execute('SELECT id,cwd,model,source,tokens_used,created_at FROM threads ORDER BY id'):
    if 'subagent' in source or model=='codex-auto-review' or not used or created>=cutoff.timestamp(): continue
    if Path(cwd).name not in {repo.name,'liza_advent_2026'}:
        match=history.execute("""SELECT 1 FROM thread_items WHERE thread_id=? AND item_type='userMessage'
          AND (item_json LIKE '%liza_advent_2026%' OR item_json LIKE '%адвент%' OR item_json LIKE '%Котопад%') LIMIT 1""",(tid,)).fetchone()
        if not match: continue
        raise ValueError('Review new candidate before inclusion: '+tid[:8])
    threads[tid]=used

parts=defaultdict(list)
for folder in ['sessions','archived_sessions']:
    for f in sorted((home/folder).rglob('rollout-*.jsonl*')):
        tid=f.name[28:64]
        if tid in threads: parts[tid].append(f)
# Reviewed primary tasks, not automatic classification of arbitrary chats.
# Keys are UTC start times of reviewed root tasks. No thread IDs in source.
primary = {
    '12-06T22:18': 'snake', '12-08T21:02': 'memory', '12-09T21:33': 'food',
    '12-10T18:04': 'fifteen', '12-10T18:36': 'cities', '12-11T20:12': 'melody',
    '12-12T22:16': 'tree', '12-12T22:31': 'chandelier', '12-12T23:04': 'perfume',
    '12-12T23:15': 'snake', '12-13T14:55': 'photo', '12-16T21:47': 'work',
    '12-19T21:26': 'dreams', '12-22T21:28': 'books', '12-25T20:49': 'plants',
    '12-28T19:40': 'catfall', '12-29T20:53': 'wrapped', '12-29T21:14': 'outro',
}
tools={'commandExecution','fileChange','imageGeneration','imageView','mcpToolCall','webSearch','collabAgentToolCall'}
sessions=[]
seen=set()
prompts=[]
prototypes=[]
generated={}
all_models=Counter()
phases=Counter()
times=defaultdict(list)
problems=Counter()
for tid,used in threads.items():
    sid=tid[:8]
    first_ms=history.execute('SELECT min(created_at_ms) FROM thread_items WHERE thread_id=? AND item_type=?',(tid,'userMessage')).fetchone()[0]
    if not first_ms: continue
    start=datetime.fromtimestamp(first_ms/1000,timezone.utc).strftime('%m-%dT%H:%M')
    topic=primary.get(start,'calendar')
    counters=[]
    delta=Counter()
    models=Counter()
    calls=Counter()
    rows={}
    for f in parts[tid]:
        for raw in unpack(f).splitlines():
            if b'item_completed' not in raw[:150] and b'token_usage_record' not in raw[:115] and b'token_count' not in raw[:150]: continue
            o=json.loads(raw)
            p=o['payload']
            if datetime.fromisoformat(o['timestamp'])>=cutoff: continue
            if p.get('type')=='item_completed':
                obj=p['item']
                k=obj['type'][0].lower()+obj['type'][1:]
                if k in tools|{'userMessage','agentMessage'}:
                    ms=round(datetime.fromisoformat(o['timestamp']).timestamp()*1000)
                    rows[obj['id']]=(k,ms,obj,'item_completed')
            if o['type']=='token_usage_record' and p['response_id'] not in seen:
                seen.add(p['response_id'])
                delta.update(p['usage'])
                models[p.get('model','unspecified')]+=1
            if p.get('type')=='token_count' and p.get('info'):
                counters.append((o['timestamp'],p['info']['total_token_usage']))
    total=sorted(counters,key=lambda c:c[0])[-1][1]
    assert total['total_tokens']==total['input_tokens']+total['output_tokens'],sid
    assert used>=total['total_tokens'],sid
    all_models.update(models)
    matches=[]
    for iid,k,ms,data in history.execute("""SELECT item_id,item_type,created_at_ms,item_json FROM thread_items
        WHERE thread_id=? AND item_type NOT IN ('reasoning','subAgentActivity','contextCompaction') ORDER BY created_at_ms,rollout_ordinal""",(tid,)):
        rows[iid]=(k,ms,json.loads(data),'thread_items')
    for iid,(k,ms,item,origin) in sorted(rows.items(),key=lambda row:row[1][1]):
        dt=datetime.fromtimestamp(ms/1000,timezone.utc)
        if dt>=cutoff or iid in seen: continue
        seen.add(iid)
        uid='cx-'+sid+'-'+str(len(times[sid])+1)
        actor='user' if k=='userMessage' else 'codex'
        desc=k
        if k=='userMessage':
            msg=' '.join(x.get('text','') for x in item['content']).split('## My request:')[-1].strip()
            prompts.append((len(msg),uid))
            desc='Запрос · '+topic
            for label,regex in [('art','рисо|картин|изображ|ассет'),('fix','исправ|поправ|не работ|сломал|баг'),('change','передел|измени|поменя|убери|замени'),('commit','комм?ит|пуш'),('testing','тест|проверь|провер'),('pause','пауз'),('rules','правил')]:
                if re.search(regex,msg,re.I): problems[label]+=1
            for fragment in ['анимация жевания сломалась','подробнее про жидкого кота','пусть лежат хоть вверх ногами','жесть, ну это прям бандиты, чуть помилее и покруглее','она беспроигрышная','а коты пропадают сами через какое-то время?']:
                if fragment in msg: quotes.append(dict(ref=uid,text=fragment,evidence='userMessage substring'))
        elif k=='agentMessage':
            desc=item.get('phase') or 'unspecified'
            phases[desc]+=1
        elif k=='commandExecution':
            cmd=str(item.get('command',''))
            if start=='11-29T21:50' and ('cat > app.js' in cmd or 'npm create ' in cmd):
                desc='Vite scaffold' if 'npm create ' in cmd else 'JS prototype'
                prototypes.append([uid,dt.astimezone(moscow).isoformat(),desc,item.get('status')])
            if 'playwright test' in cmd and topic in order and re.search(r'\b'+topic,cmd):
                matches.append(dict(ref=uid,status=item.get('status')))
        elif k=='imageGeneration':
            generated[iid]=(tid,uid,topic)
        calls[k]+=1
        times[sid].append(dt)
        event(uid,'codex',dt,k,topic,actor,desc,[tid,iid],origin)
    sessions.append(dict(id=sid,topic=topic,parts=len(parts[tid]),models=models,items=calls,
                         first=min(times[sid]).isoformat(),last=max(times[sid]).isoformat(),
                         elapsed_minutes=round((max(times[sid])-min(times[sid])).total_seconds()/60,2),
                         tokens=total,stateMatches=used==total['total_tokens'],delta_minus_total=delta['total_tokens']-total['total_tokens'],tests=matches))
save('codex-sessions',sessions)
save('funny-quotes',quotes)
totals=sum((Counter(s['tokens']) for s in sessions),Counter())
types=sum((s['items'] for s in sessions),Counter())
costliest=max(sessions,key=lambda s:s['tokens']['total_tokens'])
for key,val,unit,method in [
    ('sessions',len(sessions),'threads','nonempty project root conversations'),
    ('usage',totals,'tokens','last cumulative per thread, checked vs state and input + output'),
    ('models',all_models,'response records','unique response_id, model in token_usage_record'),
    ('item_types',types,'items','distinct item_id in thread_items and rollout completions'),('assistant',phases,'messages','phase of agentMessage'),
    ('tool_calls',sum(types[k] for k in tools),'items',', '.join(sorted(tools))),
    ('longest',max(prompts),'characters, ref','text after My request, may include pasted material'),
    ('costliest',costliest['id'],'thread','max total_tokens'),('topics',problems,'prompts','keyword hits, overlapping'),
    ('followups',types['userMessage']-len(sessions),'items','user messages after first per thread'),
    ('programming',prototypes,'events','first JS and Vite commands')]:
    metric('codex_'+key,val,unit,['codex-sessions.json','development-timeline.json'],method,'project root threads before 21:00 MSK Dec 30','Excludes reviews and spawned agents. No ChatGPT or billing inference.','calculated')


def durations(streams):
    result={}
    for gap in (5,15,30):
        intervals=[]
        for stream in streams:
            line=sorted(stream)
            intervals.extend((a,b) for a,b in zip(line,line[1:]) if (b-a).total_seconds()<=gap*60)
        merged=[]
        for a,b in sorted(intervals):
            if merged and a<=merged[-1][1]: merged[-1]=(merged[-1][0],max(b,merged[-1][1]))
            else: merged.append((a,b))
        result[gap]=round(sum((b-a).total_seconds() for a,b in merged)/3600,3)
    return result


streams=list(times.values())
user_times=[datetime.fromisoformat(r['timestamp_utc']) for r in timeline if r['source']=='codex' and r['actor']=='user']
all_times=[datetime.fromisoformat(r['timestamp_utc']) for r in timeline if r['timestamp_utc'] and r['confidence']=='high']
daily=Counter(d.astimezone(moscow).date().isoformat() for d in sum(streams,[]))
machine=[datetime.fromisoformat(r['timestamp_utc']) for r in timeline if r['source']=='codex' and r['actor']=='codex']
metric('activity',dict(codex=durations(streams),userOnly=durations([user_times]),machineOnly=durations([machine]),
       merged=durations([all_times]),byTask={g:durations([times[s['id']] for s in sessions if s['topic']==g]) for g in order},
       days=daily,nightDays=sorted({d.astimezone(moscow).date().isoformat() for d in user_times if d.astimezone(moscow).hour<6})),
       'hours / items per day / dates',['development-timeline.json'],'merge intervals at 5,15,30 min','timestamped high evidence, before adding Library saves','Includes machine time. No duration inferred for ChatGPT alone.','approximate')
metric('period',[min(all_times).isoformat(),max(all_times).isoformat(),len({d.astimezone(moscow).date() for d in all_times})],
       'UTC range and days',['development-timeline.json'],'min, max, distinct dates','timestamped high evidence, excluding file saves','Not continuous work','calculated')
print('Codex',len(sessions),totals,types,phases,[(s['id'],s['delta_minus_total']) for s in sessions if s['delta_minus_total']])
print('git',len(commits),len(calendar),len(night),last[0],peak,sum(loc.values()),game_loc,freq,metrics['banks']['value'])
save('metrics',metrics)



def fingerprint(path,b):
    data=dict(sha256=sha256(b).hexdigest(),bytes=len(b),mime=mimetypes.guess_type(path)[0])
    if data['mime'] in ('image/jpeg','image/webp','image/png'):
        with Image.open(BytesIO(b)) as image:
            data['size']=image.size
            pixels=list(image.convert('L').resize((9,8)).tobytes())
            data['dhash']='%016x'%int(''.join('1' if pixels[i]>pixels[i+1] else '0' for i in range(72) if i%9!=8),2)
    return data


dist_hashes={sha256(p.read_bytes()).hexdigest() for p in Path('dist').rglob('*') if p.is_file()}
images=[]
current={row.split('\t')[1]:row.split()[2] for row in git('ls-tree','-r',head).decode().splitlines()}
for (f,blob),rev in versions.items():
    data=fingerprint(f,git('cat-file','blob',blob))
    active=current.get(f)==blob
    role='historical' if not active else 'film project' if f.startswith('motion-comic/') else 'registry' if f in arts else 'public' if f.startswith('public/') else 'app source'
    images.append(dict(path=f,blob=blob,commit='git-'+rev,role=role,emitted=data['sha256'] in dist_hashes,**data))
sources=[a for a in images if a['role'] in ['registry','app source']]
originals=[]
for iid,(tid,uid,topic) in generated.items():
    f=home/'generated_images'/tid/(iid+'.png')
    if not f.exists(): continue
    info=fingerprint(f.name,f.read_bytes())
    matches=[(int(info['dhash'],16)^int(a['dhash'],16)).bit_count() for a in images if a.get('dhash')]
    near=[dict(path=a['path'],commit=a['commit'],distance=d) for a,d in zip([x for x in images if x.get('dhash')],matches) if d<=5]
    originals.append(dict(ref=uid,topic=topic,name=f.name,candidates=near,**info))

for a in library:
    topic=a['topic']
    game=topics.get(topic)
    a['match']=dict(game=game,paths=[f for f in arts if f.startswith('src/games/'+game+'/')] if game else [],
                    decision='thematic only' if game else 'excluded from game totals',
                    confidence='probable' if game else 'unknown',binaryIdentity=None,
                    sameSize=[x['path'] for x in images if x['bytes']==a['bytes'] and x['mime']==a['mime_type']])
    event(a['asset_id'],'chatgpt',datetime.fromisoformat(a['created_at_utc']),'saved_file',game or topic,'library',
          'Сохранён файл · '+topic,a['asset_id'],'library_metadata',a['project_relevance'])
red=[a for a in library if a['topic']=='travel_map' and a['name'].startswith('Красная площадь') and a['mime_type'].startswith('image/')]
save('asset-inventory',dict(git=images,codex=originals,library=library,
     decisions={'travel_map':'cgpt-018, Красная площадь, Фудзи, Шанхай, Стамбул и Деревня Скрытого Листа совпадают с cities/game.ts и рисунками. Не все города попали в игру.',
     'castle_postcard':'Собранная рамка и замок в fifteen/postcard. Нет доказательства конкретного файла.',
     'food_dinner':'Клош и пара совпадают с превью, жест победы с открыткой.',
     'food_catching':'Повороты Ивана и ловля блюд соответствуют food, конкретные спрайты не идентифицированы.',
     'development_illustration':'Сюжет совпадает с welcome-postcard.jpg. Тождество неизвестно.',
     'early_room_decor, early_snake_prototype, exlibris':'Не доказано, не учитываем.',
     'outro':'Архив версий 1–3 и public/outro/star.mp4 сохранены, нет подтверждения тождества по Library.'}))
metric('art',dict(sourcePaths=len(sources),distinct=len({x['sha256'] for x in sources}),
       byGame=Counter(a['path'].split('/')[2] for a in sources if a['path'].startswith('src/games/')),
       redSquare=len(red),illustrations=len(arts),archivalCodex=len(originals),
       keyframes=sum(len(re.findall(r'\bkeyframes\s*`',v)) for v in code.values()),
       sfx=['turn','good','bad','lost'],music=['snake','food','We Wish You a Merry Christmas'],
       toys=code['src/games/tree/index.tsx'].count('{ src: '),profiles=code['src/games/catfall/profiles.ts'].count('story:'),
       catSprites=code['src/games/photo/index.tsx'].count('[catsA,')+code['src/games/photo/index.tsx'].count('[catsB,'),
       compositions=code['src/games/plants/game.ts'].count('solved: ')),
       'files / definitions',['asset-inventory.json','src/games/audio.ts','src/games/melody/songs.ts','src/games'],
       'SHA-256, path, keyframes literals, game arrays, Library name prefix Красная площадь','source; separate Library & Codex','No addition of groups. Sprite sheets can include several objects. SFX from shared module only.')
timeline.sort(key=lambda r:r['timestamp_utc'] or r['date_as_displayed'] or 'z')
index={r['id']:r for r in timeline}
assert len(index)==len(timeline)
visuals=[r.split('|')[3].strip() for r in read('motion-comic/README.md').splitlines() if re.match(r'^\| \d+',r)]
rules=[r.split('|')[3].strip() for r in read('README.md').splitlines() if re.match(r'^\| \d+ ·',r)]
people=['Лиза, голова змейки','Лиза с задачами и подарками','чихуахуа, котёнок и гибрид','Лиза и блоттер','Иван и Лиза, клош и блюда','Лиза, овечки и пружины','пара в рамке у замка','Лиза с картой и самолёт','Лиза, Иван и длинный чек','Лиза с камерой, коты','Лиза с фонариком, Иван у выключателя','Лиза, цветы, горшки и листья','Лиза у клавиш, Иван танцует','Лиза, коробка и коты от Крошки до Его Величества','Лиза и рисунок ёлки']
gifts=['личное вручение','тайник','выход в кино','сюрприз','ланчбокс','тематический сюрприз','баночка','встреча','тематический сюрприз','тема котят']+['купон на косметику']*4+['типовая открытка, подарок не указан']
assert len(rules)==len(visuals)==len(order)
life=[]
references=[]
for i,g in enumerate(order):
    paths=[a['path'] for a in sources if a['path'].startswith('src/games/'+g+'/')]
    frames=[f for f in arts if f in paths]
    references.append(dict(day=i+1,title=titles[g],characters=people[i],motif=visuals[i],art=frames,objects=paths,
                           source='motion-comic/README.md + src/games/registry.ts + game assets'))
    related=[r for r in timeline if r['topic']==g and r['category']!='saved_file']
    evidence=[r['id'] for r in related if r['source']=='chatgpt']
    library_refs=[a['asset_id'] for a in library if topics.get(a['topic'])==g]
    cx=[r['id'] for r in related if r['category']=='userMessage']
    history_refs=[r['id'] for _,r in commits if any(f.startswith('src/games/'+g+'/') or (g=='snake' and 'SnakeGame/' in f) for f in r['changes'])]
    test=[r['id'] for _,r in commits if any(f.startswith('tests/'+g+'.') or f.startswith('tests/'+g+'-') for f in r['changes'])]
    if g=='memory':
        history_refs=['git-0b1fdc8']+history_refs
        test=[r['id'] for _,r in commits if 'tests/calendar-flow.spec.ts' in r['changes'] and 'Memory Tiles' in read('tests/calendar-flow.spec.ts',r['reference'])]
    content={f:touches[f][0] for f in paths}
    revisions=[r for r in history_refs[1:] if r in metrics['fixes']['value']]
    # Earlier game ideas vs the scoped request to build that game.
    idea = cx[3] if g=='catfall' else 'cgpt-005' if g in ('snake','memory') else None
    dated = [r for r in evidence+cx if index[r]['timestamp_utc']]
    first_seen = min(dated,key=lambda r:index[r]['timestamp_utc']) if dated else None
    if not idea: idea=next(iter(evidence or cx),None)
    artwork_events=[r['id'] for r in related if r['category']=='imageGeneration']
    life.append(dict(game=g,day=i+1,title=titles[g],gift=gifts[i],rules=rules[i],schedule=schedule[g],codeLOC=game_loc[g],
        idea=idea, earliestTimedRecord=first_seen,chatEvidence=evidence,requests=cx,
        savedFiles=library_refs, assetEvidence='topic only, not binary identity',
        implementationRequest=cx[4] if g=='catfall' else cx[0],
        stages=dict(mechanic='src/games/'+g,illustrations=frames,tests=test or None,deploy=None),
        illustrationEdits=[r for r in evidence if index[r]['category'] in ('edit','revision','correction','image_edit')]+
        artwork_events or None,
        firstCode=history_refs[0],finalMechanic=schedule[g][0]['ref'] if g=='memory' else history_refs[0],commits=history_refs,content=content,firstTestFile=test[0] if test else None,
        testHistory=test,fixes=revisions or None,deploy=None,confidence='git exact / task-level attribution approximate',
        dates={r:index[r]['timestamp_utc'] or index[r]['date_as_displayed'] for r in dict.fromkeys([idea]+evidence+cx+history_refs+test+list(content.values())+library_refs+artwork_events)}))
    for r in evidence+cx: index[r]['links'].append(life[-1]['finalMechanic'])
    for r in library_refs: index[r]['links'].extend(sorted({content[f] for f in frames}))
save('outro-references',dict(brief='Vertical 15–20 s, star from box, no pets in finale. Existing 32 s MP4 unchanged.',games=references))
save('game-lifecycle',life)
save('development-timeline',timeline)
save('records',dict(busiest=[d for d in calendar if calendar[d]==calendar[peak]],mostMoves=max(order,key=lambda g:len(schedule[g])),
    largestGame=max(game_loc,key=game_loc.get),mostArt=metrics['art']['value']['byGame'].most_common(1),
    redSquareFiles=[x['asset_id'] for x in red],**{k:metrics[k] for k in ['frequent','largest','night_latest','longest_git','codex_costliest','codex_longest']}))
metric('idea_batches',[15,15],'ideas',['cgpt-005','cgpt-006','cgpt-007'],'two brainstorm lists','concept','not distinct implemented games')
metric('tree_route',schedule['tree'],'windows',['git-history.json','src/calendar/days.ts'],'ordered change points','tree')
metric('batch_counts',Counter(r['category'] for r in records if r['project_relevance']!='candidate'),
       'records',['events'],'category frequency, possible duplicates not actions','reconstruction','not global counts')
metric('saved_series',Counter(a['topic'] for a in library),'files',['asset_inventory'],'group by topic','Library','includes candidates')
metric('artwork_levels',dict(dreamsTarget=20,plants=3,catfall=9,treeMinimum=5,memoryPairs=12),
       'normal targets or tiers',['README.md','src/games'],'read rules and arrays','normal difficulty','No common level count')
metric('coverage',dict(threadParts=sum(s['parts'] for s in sessions), indexed=Counter(e['evidence'] for e in timeline if e['source']=='codex'),
                       uniqueThreads=len(threads),matchingState=sum(s['stateMatches'] for s in sessions)),
       'files / events / threads',['thread_items','rollouts','threads'],'dedupe ID','Codex sample')
save('metrics',metrics)
print(metrics['art']['value'],[x['path'] for x in sources if not x['emitted']])
print([(v['game'],v['firstCode'],v['firstTestFile']) for v in life])


# Explicit allowlist. No source IDs, automatic quote extraction or raw metadata in the client.
quote_map={'chew':'анимация жевания сломалась','arms':'Нет, девочку с 2 руками',
           'hand':'Убери 3 руку','bandits':'жесть, ну это прям бандиты, чуть помилее и покруглее',
           'cats':'пусть лежат хоть вверх ногами','book':'Как-то не хочется держать большую базу ради 10 вопросов'}
assert all(sum(q['text']==text for q in quotes)==1 for text in quote_map.values())
assert '15' in records[4]['description'] and '15' in records[5]['verbatim_text']
assert last[1]['id']=='git-d8da519' and max(game_loc,key=game_loc.get)=='catfall'
assert first['id']=='cgpt-004' and len(set(books))==len(books) and set(books)<=set(bank)
assert len(commits)==sum(calendar.values()) and len(sessions)==45
assert all(s['topic'] in primary.values() or s['topic']=='calendar' for s in sessions)
assert {s['topic'] for s in sessions} >= set(order)
assert all(x['name'].startswith('Красная площадь') and x['created_at_utc'].startswith('2026-12-10') for x in red)
public=dict(idea=datetime.fromisoformat(first['timestamp_utc']).astimezone(moscow).strftime('%d.%m.%Y · %H:%M'),
            firstBatch=15,gameCount=len(order),artCount=len(arts),commits=len(commits),days=len(calendar),
            heat=[calendar[d] for d in range(1,32)],peaks=[d for d in calendar if calendar[d]==calendar[peak]],
            nightCount=len(night),latest=last[0].strftime('%H:%M:%S'),sourceLines=sum(loc.values()),
            sessions=len(sessions),tokenMillions=round(totals['total_tokens']/1e6),cacheMillions=round(totals['cached_input_tokens']/1e6),
            squares=len(red),bookBank=len(bank),books=len(books),catLines=game_loc['catfall'],profiles=metrics['art']['value']['profiles'],
            treeDays=[s['day'] for s in schedule['tree']],quotes=quote_map)
destination=repo/'src/components/AdventWrapped/wrapped-data.json'
if args.write_public:
    destination.parent.mkdir(exist_ok=True)
    destination.write_text(json.dumps(public,ensure_ascii=False,indent=2)+'\n')
else:
    assert json.loads(destination.read_text())==public,'Public metrics drift'
print('Verified',len(public),'fields')
