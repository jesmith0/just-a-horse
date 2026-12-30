# Video Rendered from Code

For animated titles, charts, timetables, product cards, and product films that need regular updates. Changing a price or date means rendering again, not editing again. The setup takes time, so it pays off over several videos. For one simple video, use an editor.

## How It Works

1. Build the video as a web page.
2. Write one function that draws the page for any moment, `renderAt(t)`.
3. Take a screenshot of every frame.
4. Join the frames with ffmpeg.

Each frame must depend only on `t`. Don't use the current time, unseeded random numbers, CSS transitions, or anything left over from the previous frame. Then any frame can be redrawn alone, and every render comes out the same.

## Worked Example

A five-second notice for a bakery. Tested in December 2026 with Playwright 1.66 and ffmpeg 9.0.

`film.html`:
```html
<!doctype html>
<style>
  body { margin: 0; width: 1920px; height: 1080px; background: #fff; font: 700 96px sans-serif }
  .line { position: absolute; left: 160px; top: 420px }
</style>
<div class="line" id="one">Open Saturdays from 8</div>
<div class="line" id="two">Fresh bread until we sell out</div>
<script>
  const clamp = (n) => Math.min(1, Math.max(0, n))
  const ease = (n) => 1 - (1 - clamp(n)) ** 3

  // Everything on screen is worked out from t, in seconds
  function scene(id, from, to, t) {
    const el = document.getElementById(id)
    el.style.display = t >= from && t < to ? "block" : "none"
    const p = ease((t - from) / 0.4)
    el.style.opacity = p
    el.style.transform = `translateY(${(1 - p) * 40}px)`
  }
  window.duration = 5
  window.renderAt = (t) => { scene("one", 0, 2.5, t); scene("two", 2.5, 5, t) }

  // Preview one moment in a browser: film.html?t=3
  renderAt(Number(new URLSearchParams(location.search).get("t") ?? 0))
</script>
```

`render.mjs`:
```js
import { mkdirSync, rmSync } from "node:fs"
import { pathToFileURL } from "node:url"
import { chromium } from "playwright"

const fps = 30
rmSync("frames", { recursive: true, force: true })
mkdirSync("frames")
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } })
await page.goto(pathToFileURL("film.html").href)
await page.evaluate(() => document.fonts.ready)
const total = Math.round((await page.evaluate(() => window.duration)) * fps)
for (let i = 0; i < total; i++) {
  await page.evaluate((t) => window.renderAt(t), i / fps)
  await page.screenshot({ path: `frames/${String(i).padStart(5, "0")}.png` })
}
await browser.close()
```

```bash
npm install playwright && npx playwright install chromium
node render.mjs
ffmpeg -framerate 30 -i frames/%05d.png -c:v libx264 -crf 18 -pix_fmt yuv420p -movflags +faststart film.mp4
```

Some Linux builds of ffmpeg leave out `libx264`. Use `-c:v libopenh264 -b:v 8M` instead of `-c:v libx264 -crf 18` there.

`render.mjs` deletes and remakes a folder called `frames`, so run it in its own project folder.

**Check it without watching in real time.** This makes a sheet with one frame per second:
```bash
ffmpeg -i film.mp4 -vf "fps=1,scale=640:-1,tile=2x3" -frames:v 1 contact.png
```
Raise the `tile` numbers for longer videos.

## Sound

Use a person's recorded voice, licensed music, or both. This lowers the music while the voice is speaking:

```bash
ffmpeg -i film.mp4 -i voice.wav -i music.wav -filter_complex \
  "[1:a]apad,asplit[voice][key];[2:a]volume=0.4[bed];[bed][key]sidechaincompress=threshold=0.03:ratio=8:release=400[ducked];[voice][ducked]amix=inputs=2:duration=shortest:normalize=0[mix]" \
  -map 0:v -map "[mix]" -c:v copy -c:a aac -shortest mixed.mp4
```

The music must be at least as long as the video. Then even out the overall loudness:

```bash
ffmpeg -i mixed.mp4 -c:v copy -c:a aac -ar 48000 -af loudnorm=I=-14:TP=-1.5:LRA=11 final.mp4
```

These levels are starting points. A person needs to listen on a phone and on headphones, especially to the end of the music.

**Captions:** upload a `.vtt` or `.srt` file where the platform accepts one. To put them in the picture:
```bash
ffmpeg -i final.mp4 -vf "subtitles=captions.vtt" -c:v libx264 -crf 18 -c:a copy captioned.mp4
```

## Showing a Real Product

- **Physical product:** use real photos, fitted inside a margin so slow zooms don't cut off the edges.
- **Software:** use screenshots, or saved copies of the real pages from a test account with made-up data. Never invent a screen.
- **Check every label and claim** against the product itself, not only its help pages. If the two disagree, note it for whoever maintains the help pages.
- **Look for private details** before saving captures to a shared project: names, emails, keys, time zones.

## Design

- Say what the thing is in the first line.
- One idea on screen at a time, up long enough to read twice.
- Large text: on a 1080p video for the web, body text under about 40 pixels is hard to read on a phone.
- Cut or slide between scenes. Long fades between two busy screens are hard to follow.
- Keep motion small, and avoid flashing.
- Finish on the logo, one line, and one address or next step.

## Building a Library

For a team making many product videos:

- **Share the parts:** colors, type, captions, pointer, and end card live in one place, so one fix reaches every video.
- **Keep a facts sheet:** supported features, prices, names, and the made-up people used in demos.
- **Keep a list of videos:** where each is used, when it was last checked, and who approved it.
- **Write down review notes as rules,** so the next video starts from them.
- **Save beside each video:** its script, captions, poster, licenses, and rebuild command.
- **Review after product changes.** Update or remove any video that's no longer true.

If several scripts render on one computer, limit how many run at once and stop only the ones you started.

## Before Publishing

- [ ] Frame sheet checked for cut-off words, tiny text, and empty frames
- [ ] Longest and shortest text tested, if made from a list
- [ ] Every claim checked and dated in the project notes
- [ ] A person has listened to the sound
- [ ] Captions or transcript included
- [ ] The user has approved the final file
