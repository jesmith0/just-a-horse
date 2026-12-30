# Web Image Files and Share Images

Every tool here is free. Tested in December 2026 with ImageMagick 7.1 and Playwright 1.66.

## Which Format

| Format | Use for |
|---|---|
| **WebP** | Most photos and graphics on a website |
| **JPEG** | Photos for email, share images, and uploads that don't accept WebP |
| **PNG** | Screenshots, sharp text, and transparency |
| **SVG** | Logos, icons, and simple diagrams |
| **AVIF** | Often smaller than WebP, if your tools and site support it |

If your site builder already resizes and converts images, upload a good original and let it.

## Resize and Compress

These write new files and leave the original alone. `1600x>` means "no wider than 1600 pixels, and never enlarge."

```bash
# Photo to WebP
magick photo.jpg -auto-orient -resize '1600x>' -strip -quality 80 photo-1600.webp

# Photo to JPEG
magick photo.jpg -auto-orient -resize '1600x>' -strip -quality 82 photo-1600.jpg

# Check the real format, size, and dimensions
magick identify photo-1600.webp
```

- `-strip` removes location data. It also removes copyright and AI-source metadata and color profiles. Leave it off for images that must keep an AI label, and remove the location another way.
- Convert unusual color profiles to sRGB before stripping, or colors can shift.
- If your copy of ImageMagick can't write AVIF, it may save a different format under the `.avif` name. `magick identify` shows what you got.

There's no single right file size. Compare quality 70, 80, and 90 at the displayed size and keep the smallest that still looks good.

## Markup

**Main image at the top of a page:**
```html
<img src="/img/loaf-1600.webp"
     srcset="/img/loaf-800.webp 800w, /img/loaf-1600.webp 1600w"
     sizes="(max-width: 800px) 100vw, 800px"
     width="1600" height="1067" fetchpriority="high"
     alt="Round sourdough loaf cooling on a wire rack">
```

**Images further down:** the same, with `loading="lazy"` in place of `fetchpriority="high"`. Lazy-loading the main image [delays it](https://web.dev/articles/optimize-lcp).

Set `width` and `height` to the real file's proportions, with `height: auto` in the CSS. Google doesn't index CSS background images, so use `<img>` for pictures you want found ([Google Images guidance](https://developers.google.com/search/docs/appearance/google-images)).

## Share Images

Tags go in the page's `<head>`. Use full URLs.

```html
<meta property="og:image" content="https://example.com/share/sourdough.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="How to store sourdough so it lasts the week">
<meta name="twitter:card" content="summary_large_image">
```

- Use a relevant image with a few large words at most. Check it at 300 pixels wide.
- Apps cache previews. After a change, use a new file name or the platform's preview tool.
- Open the image URL in a private window. If it needs a login, the preview will fail.

### Make one from HTML

Useful for a shop with many products, or a site with many articles.

`card.html`:
```html
<!doctype html>
<style>
  body { margin: 0; width: 1200px; height: 630px; display: grid; place-content: center;
         background: #17324d; color: #fff; font: 700 72px/1.2 sans-serif }
  p { max-width: 960px; margin: 0; text-align: center }
</style>
<p>How to store sourdough so it lasts the week</p>
```

```bash
npm install playwright && npx playwright install chromium
npx playwright screenshot --viewport-size=1200,630 "file://$PWD/card.html" card.png
magick card.png -quality 85 card.jpg
```

For a batch, fill the template from a list, then test the longest title, the shortest title, and one with accents.

For a 2x image of a product screen, set `deviceScaleFactor: 2` in a Playwright script:

`shot.mjs`:
```js
import { pathToFileURL } from "node:url"
import { chromium } from "playwright"

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 2 })
await page.goto(pathToFileURL("card.html").href)
await page.evaluate(() => document.fonts.ready)
await page.screenshot({ path: "card.png" })
await browser.close()
```
