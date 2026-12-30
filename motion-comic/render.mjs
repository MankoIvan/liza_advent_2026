import { bundle } from '@remotion/bundler'
import { openBrowser, renderMedia, renderStill, selectComposition } from '@remotion/renderer'
import { existsSync, mkdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
process.chdir(fileURLToPath(new URL('.', import.meta.url)))
const board = JSON.parse(readFileSync('src/board.json', 'utf8'))
const [mode = 'draft', ...args] = process.argv.slice(2)
if (!['board', 'score', 'draft', 'master', 'stills', 'frames', 'site'].includes(mode))
  throw Error('Expected board, score, draft, master, stills, frames or site')
const mac = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const browserExecutable = process.env.CHROME_PATH || (existsSync(mac) ? mac : null)
const serveUrl = await bundle({ entryPoint: resolve('src/index.tsx'), publicDir: resolve('public') })
const puppeteerInstance = await openBrowser('chrome', { browserExecutable })
try {
  const base = { serveUrl, browserExecutable, puppeteerInstance }
  const composition = await selectComposition({
    ...base,
    id: mode === 'board' ? 'Board' : mode === 'score' ? 'Score' : 'LastWindow',
  })
  const options = { ...base, composition }
  mkdirSync('dist/illustrations', { recursive: true })
  if (mode === 'board')
    await renderStill({ ...options, frame: 0, imageFormat: 'jpeg', jpegQuality: 96, output: 'storyboard.jpg' })
  else if (mode === 'stills' || mode === 'frames') {
    const stills =
      mode === 'frames'
        ? args.map((f) => [+f, 'frame-' + f, true])
        : [
            ...board.map(({ hero, art }, i) => [
              hero,
              'illustrations/' + String(i + 1).padStart(2, '0') + '-' + art,
              i !== 14,
            ]),
            [959, 'illustrations/15-greeting', true],
          ]
    for (const [frame, file, lettering] of stills) {
      await renderStill({
        ...options,
        frame,
        composition: lettering
          ? composition
          : await selectComposition({ ...base, id: 'LastWindow', inputProps: { lettering: false } }),
        imageFormat: 'png',
        output: 'dist/' + file + '.png',
      })
      console.log(file)
    }
  } else {
    let step = -1
    await renderMedia({
      ...options,
      codec: mode === 'score' ? 'wav' : 'h264',
      imageFormat: 'jpeg',
      jpegQuality: mode === 'master' ? 99 : 95,
      concurrency: 7,
      crf: mode === 'score' ? undefined : mode === 'master' ? 16 : 20,
      scale: mode === 'draft' ? 0.5 : 1,
      audioCodec: mode === 'score' ? undefined : 'aac',
      audioBitrate: '256k',
      outputLocation: 'dist/' + mode + (mode === 'score' ? '.wav' : '.mp4'),
      onProgress: ({ progress }) => {
        if (Math.floor(progress * 10) > step) {
          step = Math.floor(progress * 10)
          console.log(step * 10 + '%')
        }
      },
    })
  }
} finally {
  await puppeteerInstance.close({ silent: true })
}
