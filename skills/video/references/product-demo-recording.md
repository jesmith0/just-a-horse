# Scripted Product Demo Recording

For web apps. A script drives the real product in a browser and records it, so the same demo can be remade after every release. For a one-off, a normal screen recording is quicker.

Use it when the interface changes often, several demos need the same look, or a feature must be shown from a test build before launch.

## Before Recording

1. **One task per video,** such as "change how often you get the summary."
2. **Scene list:** one line per step. Each line becomes a caption, so write it as one. Around 50 to 80 characters reads comfortably.
3. **Demo account** with made-up people and data, reset before each run.
4. **Safe address:** run against a local or test copy, never live customer data. Check which database any reset command will touch, and pass its address explicitly.
5. **Click through it by hand once.** A script will happily record a blank or broken page.

## Record

Needs Node 20 or later. Tested with Playwright 1.66 in December 2026 on a small sample page; replace the two steps with your own.

```bash
npm install playwright && npx playwright install chromium
DEMO_URL=http://localhost:3000/settings node record.mjs
```

`record.mjs`:
```js
import { writeFileSync } from "node:fs"
import { chromium } from "playwright"

const size = { width: 1280, height: 720 }
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: size })
await page.goto(process.env.DEMO_URL)

const captions = []
await page.screencast.start({ path: "demo.webm", size })
const start = Date.now()
await page.screencast.showActions({ cursor: "pointer", style: { highlight: "outline: 3px solid #1a73e8", title: "display: none" } })

// Show a caption, leave time to read it, then act
async function step(text, action) {
  const from = Date.now() - start
  const caption = await page.screencast.showOverlay(
    `<div style="position:fixed;bottom:32px;left:0;right:0;text-align:center">
       <span style="background:#111;color:#fff;font:28px sans-serif;padding:12px 20px">${text}</span>
     </div>`)
  await page.waitForTimeout(Math.max(2000, text.length * 80))
  await action()
  await page.waitForTimeout(1000)
  await caption.dispose()
  captions.push({ text, from, to: Date.now() - start })
}

await step("Pick how often you want the summary", () =>
  page.getByRole("combobox", { name: "Digest schedule" }).selectOption("Weekly"))

await step("Save, and wait for the confirmation", async () => {
  await page.getByRole("button", { name: "Save changes" }).click()
  await page.getByText("Saved schedule: Weekly").waitFor()
})

await page.screencast.stop()
writeFileSync("captions.json", JSON.stringify(captions, null, 2))
await browser.close()
```

What matters in it:

- **`showActions`** draws a pointer and outlines each element, because an automated browser has no visible cursor. `title: "display: none"` hides Playwright's technical labels.
- **Wait for the result, not a fixed time.** The second step waits for the "Saved" message, so the video can't show a click with no outcome. For a saved setting, reload and check it again.
- **Caption text goes in as HTML.** Escape `<` and `&` if your captions contain them.
- **Sign in before `screencast.start`** so passwords never appear. Keep login details in environment variables.

### When the caption appears

| Step | Order |
|---|---|
| A click that opens a new page | Caption, time to read, then click |
| Typing, dragging, or opening a menu | Caption stays up while it happens |
| Arriving at a finished result | Show the result, then the caption |

Captions that describe a page the viewer has already left are the most common fault.

## Finish

**Make an MP4:**
```bash
ffmpeg -i demo.webm -c:v libx264 -crf 20 -pix_fmt yuv420p -movflags +faststart demo.mp4
```
Some Linux builds of ffmpeg leave out `libx264`. Use `-c:v libopenh264 -b:v 5M` instead of `-c:v libx264 -crf 20` there.

**Make a transcript and caption file** from `captions.json`, which holds each line with its start and end time in milliseconds. If the captions are already in the picture, offer the text as a transcript instead of showing it twice.

**Add a voice, if wanted.** Have a person read the script while watching the silent video, and record it. Then add it with music using the mix command in [code-rendered-product-films.md](code-rendered-product-films.md#sound). If a line runs long, lengthen that step's wait and record the demo again. Don't use text-to-speech.

## Troubleshooting

| Problem | Likely cause |
|---|---|
| Sent back to login on every page | Browsers reject `Secure` cookies over plain HTTP, except on localhost. Use localhost or HTTPS |
| Blank video | The app failed on startup, often from a missing setting. Open it by hand and read the browser console |
| A step finds two matches | Data left from the last run. Reset the demo account first |
| Outlines or captions missing | An older Playwright. Screen recording arrived in 1.59 and outline styles in 1.64 ([docs](https://playwright.dev/docs/api/class-screencast)) |
| Soft or small text | `size` doesn't match the viewport, or the page needs zooming in |

## Check the Result

- [ ] Every label and step matches the current product
- [ ] Each result is visible long enough to read on a phone
- [ ] Captions never cover the thing being clicked
- [ ] No real names, emails, keys, or internal addresses
- [ ] Waiting time that was cut is disclosed where speed matters
- [ ] Temporary settings changed for recording are put back
- [ ] The user has watched it through
