# Google Play Limits and Rules

Checked December 2026 against Google's pages, linked below. Check Play Console before you submit.

## Text

| Field | Limit |
|---|---|
| App name | 30 characters |
| Short description | 80 characters |
| Full description | 4,000 characters |

[The limits](https://support.google.com/googleplay/android-developer/answer/9859152) are the same for every script.

**What search uses:** Google says [the text in your listing helps people discover the app](https://support.google.com/googleplay/android-developer/answer/4448378), and that ranking combines ratings, reviews, downloads, and other factors. It keeps the weights private.

**Not allowed in the name, icon, or developer name** ([metadata policy](https://support.google.com/googleplay/android-developer/answer/9898842)):

- Emojis, emoticons, or repeated special characters
- All capitals, unless that's the brand
- Anything suggesting rank, price, a promotion, or a Google Play program, such as "#1", "10% off", or "Editor's Choice"

**Not allowed in the description:** unattributed testimonials, blocks of keywords, or repeated and irrelevant words.

**Short description:** Google also advises against "download now", awards, prices, emojis, and capitals for emphasis. It says extra keywords there won't affect ranking.

## Images

From Google's [preview asset guide](https://support.google.com/googleplay/android-developer/answer/9866151):

| Asset | Requirement |
|---|---|
| App icon | 512 × 512, 32-bit PNG, up to 1,024 KB |
| Feature graphic (required) | 1024 × 500, JPEG or 24-bit PNG, no transparency |
| Phone screenshots | 2 to 8. Each side 320 to 3,840 pixels, up to 8 MB. The long side can't be more than 2.3 times the short side |
| Tablet and Chromebook | Up to 8, 1,080 to 7,680 pixels. At least 4 to show the experience |
| Foldable | 3 to 8, 960 to 3,840 pixels, in several shapes |
| Wear OS | At least 1, square, 384 × 384 or larger. App screen only, with no frames or added text |
| Android TV | At least 1, plus a 1280 × 720 banner |

To be eligible for larger placements, apps need at least four screenshots at 1080 × 1920 portrait or 1920 × 1080 landscape. Games need three.

**Recommended for screenshots:** show the real app, put interface in the first three, and keep taglines to 20% of the image. Leave out rankings, awards, testimonials, prices, "install now", and hands touching a device. Write alt text of 140 characters or fewer.

**Feature graphic:** keep the main subject near the center, because the edges get cropped. Don't repeat the icon.

## Preview video

One YouTube link, public or unlisted, embeddable, with ads off and no age restriction. It may play muted for up to 30 seconds. Google suggests showing the real app within the first 10 seconds, having at least 80% of the video show the real experience, and adding captions.

## Categories and tags

One category and [up to five tags](https://support.google.com/googleplay/android-developer/answer/9859673). Pick tags that would be obvious to someone who has never seen the app.

## Extra listings, tests, and events

- **[Custom store listings](https://support.google.com/googleplay/android-developer/answer/9867158):** up to 50, each with its own name, icon, text, and images. Aim them by country, search keyword, link, ads, pre-registration, or people inactive for 28 days. They aren't translated automatically.
- **[Store listing experiments](https://support.google.com/googleplay/android-developer/answer/12053285):** one default graphics experiment, or up to five localized ones, with up to two variants each. Only localized experiments can test descriptions. Someone viewing in a language with its own graphics isn't part of the default test. Experiments stop after six months.
- **[Promotional content](https://support.google.com/googleplay/android-developer/answer/12932541):** open to all games, and to apps that meet Google's eligibility rules. Events run up to four weeks. Submit at least 4 days ahead, or 14 if you're asking to be featured.

## Reviews

- [Policy](https://support.google.com/googleplay/android-developer/answer/9898684): no rewards for ratings, no fake reviews, and no asking for a higher rating in a reply.
- [In-app review prompt](https://developer.android.com/guide/playcore/in-app-review): ask no questions before it, don't alter the card, and don't tie it to a button. Google limits how often it appears and doesn't publish the number.

## App quality

Google may show an app less, or put a warning on its page, when it goes over these [Android vitals](https://developer.android.com/topic/performance/vitals) limits:

| Measure | Overall | On one phone model |
|---|---|---|
| Crashes users notice | 1.09% | 8% |
| Freezes users notice (ANR) | 0.47% | 8% |
| Excessive partial wake locks | 5% | None |

New limits on memory use and code optimization can affect visibility from February 15, 2027.
