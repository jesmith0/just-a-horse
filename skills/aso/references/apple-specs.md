# App Store Limits and Rules

Checked December 2026 against Apple's pages, linked below. Apple changes these, so check App Store Connect before you submit.

## Text

| Field | Limit | Notes |
|---|---|---|
| App name | 2–30 characters | Used in search |
| Subtitle | 30 characters | Used in search. No unprovable claims or mentions of other apps |
| Keywords | 100 | Used in search, hidden from shoppers. See the note below |
| Promotional text | 170 characters | Editable at any time. Apple says it doesn't affect search ranking |
| Description | 4,000 characters | Plain text. Changes with a new version |
| What's New | 4,000 characters | Required for every version after the first |
| In-app purchase name | 35 characters | Purchases you promote can appear in search |
| In-app purchase description | 55 characters | |

Sources: [product page](https://developer.apple.com/app-store/product-page/), [version information](https://developer.apple.com/help/app-store-connect/reference/app-information/platform-version-information), [app information](https://developer.apple.com/help/app-store-connect/reference/app-information/app-and-compliance-information).

**Keyword limit:** Apple's product page guide says 100 characters. Its App Store Connect help says 100 bytes, which would hold fewer characters in languages such as Korean or Arabic. Go by the counter in App Store Connect.

**What search uses:** Apple lists [the title, subtitle, keywords, and primary category](https://developer.apple.com/app-store/search/), plus behavior such as downloads, ratings, and reviews. It also says the secondary category is indexed. The description isn't in that list.

**App tags:** in the US store, Apple creates tags from your listing with AI and human review. You can [remove ones that don't fit](https://developer.apple.com/help/app-store-connect/manage-app-information/manage-app-tags) in App Store Connect.

## Screenshots

One to 10 per device size, in JPEG or PNG, with no transparency. Apple scales the largest ones down if the app looks the same on each size.

| Device | Portrait size in pixels |
|---|---|
| iPhone, large Dynamic Island display | 1260 × 2736, 1290 × 2796, or 1320 × 2868 |
| iPhone, medium Dynamic Island display | 1179 × 2556 or 1206 × 2622 |
| iPad, 13-inch (required for iPad apps) | 2064 × 2752 or 2048 × 2732 |
| Mac (16:10, landscape) | 1280 × 800 up to 2880 × 1800 |
| Apple TV (landscape) | 1920 × 1080 or 3840 × 2160 |
| Apple Vision Pro (landscape) | 3840 × 2160 |

Apple's page gives two answers on which iPhone size is required. The summary names the medium display. The table ties the requirement to the large sizes. Providing both avoids the question.

From April 2027, apps built with the iOS 27.1 SDK or later will also need iPhone Duo screenshots. Watch sizes and older devices are in the [full list](https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications).

## App previews

- Up to 3 per device size and language, 15 to 30 seconds, 500 MB at most
- .mov, .m4v, or .mp4, up to 30 frames per second
- 886 × 1920 for current iPhones in portrait, 1200 × 1600 for the 13-inch iPad
- Shown before screenshots, and plays muted

Only screen recordings of the app itself. Don't film hands or people using a device. Text and narration are allowed. Say when something shown needs a purchase, and leave out prices and dates. Sources: [specifications](https://developer.apple.com/help/app-store-connect/reference/app-information/app-preview-specifications), [guidance](https://developer.apple.com/app-store/app-previews/).

## Header and search images

From iOS 27, a page can have a [header and a separate search result image or video](https://developer.apple.com/app-store/asset-best-practices/). They can show your brand or content as well as app screens, but no prices, website addresses, or awards you haven't won. If you skip the search one, screenshots and previews appear as before. [Sizes and safe areas](https://developer.apple.com/help/app-store-connect/reference/app-information/creative-assets-specifications).

## Extra pages, tests, and events

- **[Custom product pages](https://developer.apple.com/app-store/custom-product-pages/):** up to 70. Vary screenshots, previews, and promotional text. Each combination of keywords can belong to only one page. Reviewed separately from app updates.
- **[Product page optimization](https://developer.apple.com/app-store/product-page-optimization/):** one test at a time, up to three alternatives, up to 90 days. A test can't be edited once it starts. Icons being tested must already be in the published app. Apple suggests waiting for at least 90% confidence.
- **[In-App Events](https://developer.apple.com/app-store/in-app-events/):** up to 10 live at once, each up to 31 days, promoted up to 14 days ahead. Name 30 characters, short description 50, long description 120. Not for daily tasks, or price promotions with nothing new.

## Ratings

The system prompt appears at most three times per person in 365 days. You can reset the average with a new version, but written reviews stay, and a low count can put people off. You may quote a review in marketing [only with the reviewer's permission](https://developer.apple.com/app-store/ratings-and-reviews/).

## Rules that often matter

From the [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/):

| Rule | In short |
|---|---|
| 2.3.1 | No misleading marketing, missing features, or false prices |
| 2.3.2 | Say when something shown needs an extra purchase |
| 2.3.3 | Screenshots show the app in use, not only a title or login screen |
| 2.3.7 | No trademarks, popular app names, prices, or irrelevant phrases in the name, keywords, or other listing fields |
| 2.3.8 | Images and previews suit ages 4 and up, even if the app doesn't |
| 2.3.9 | Have the rights to everything shown, and use fictional account data |
| 2.3.10 | No names or images of other mobile platforms |
| 3.2.2(x) | Don't make people rate or review to use the app |
| 5.6.1 | Use Apple's review prompt, not your own |
