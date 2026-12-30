# Meta (Facebook and Instagram)

Checked against Meta's developer pages in December 2026 unless noted.

## Setup

1. **Find or create the dataset** in Events Manager. The dataset ID is the Pixel ID. If one exists for this site, reuse it.
2. **Install the Pixel once.** Copy the base code from Events Manager into the site's shared header, or use the shop platform's own Meta integration, or a Tag Manager tag that requires ad consent. Never two of these.
3. **Hold it until the visitor agrees.** Where consent is required, don't load the Pixel before a yes. If it must be on the page, Meta's [consent call](https://developers.facebook.com/docs/meta-pixel/implementation/gdpr) holds back its events. Call it on every page, before `init`:

```javascript
fbq('consent', 'revoke');
fbq('init', 'YOUR_PIXEL_ID');
fbq('track', 'PageView');

// Only after the visitor accepts ad tracking:
fbq('consent', 'grant');
```

   The script itself still loads from Meta this way, so blocking it until consent is the safer choice. Meta's [terms](https://www.facebook.com/legal/technology_terms) also ask for a clear notice on every page that uses the Pixel.

4. **Send the event when the outcome is confirmed:**

```javascript
fbq('track', 'Lead', {}, { eventID: 'enquiry-1234' });

fbq('track', 'Purchase', { value: 49.00, currency: 'USD' }, { eventID: 'order-1234' });
```

5. **Choose that event in the ad set.**

Use [standard events](https://developers.facebook.com/docs/meta-pixel/reference) where one fits: `Lead`, `Schedule` for bookings, `Contact`, `CompleteRegistration`, `Donate`, `Purchase` (needs value and currency). Names are case-sensitive. Don't describe a health, financial, or other sensitive condition in an event name.

## Test

Events Manager > your dataset > **Test Events**. Open the site from there, accept the banner, and complete one real journey. Expect one `PageView` per page and one `Lead` or `Purchase` per outcome. Then repeat with consent declined and expect nothing.

Turn off your own ad blocker for the test. Use the **Diagnostics** tab for warnings.

## Conversions API

The Conversions API sends events from a server. Decide whether you need it in [server-side.md](server-side.md). If you do:

- **Send only events with recorded ad consent** where consent is required.
- **Share the ID.** The Pixel's `eventID` must equal the server's `event_id`, and the event names must match. Meta drops the later copy if both arrive [within 48 hours](https://developers.facebook.com/docs/marketing-api/conversions-api/deduplicate-pixel-and-server-events). `order-123` and `order_123` don't match.
- **Be on time.** Web events can be [up to 7 days old](https://developers.facebook.com/docs/marketing-api/conversions-api/using-the-api). One older event fails the whole request. In-store sales have 62 days.
- **Set `action_source` truthfully:** website, phone call, physical store, and so on.
- **Hash contact details** as Meta specifies. They're still personal data.
- **Remove `test_event_code` before going live.** Test events aren't thrown away. They count in measurement and targeting.

Test Events shows whether a pair was deduplicated.

**Event Match Quality** is Meta's 1 to 10 score for how well events match people. Meta suggests [6 or higher](https://developers.facebook.com/documentation/ads-commerce/conversions-api/verifying-setup). Don't collect extra personal details to lift a score. Send what the customer gave you and agreed to share, or accept a lower number.

## Common Faults

| Symptom | Likely cause |
|---|---|
| `PageView` but no `Lead` | Only the base code is installed, or the success signal is wrong |
| Two events per outcome | Two installs, or a Pixel and server pair with different IDs |
| Works for you, low in production | Visitors decline or ignore the banner. Expected |
| Events in someone else's account | An old agency's Pixel ID is still on the site |
| Event fires, then the page changes and it's lost | Send it on the next page instead |
| A custom event can't be chosen in the ad set | Use a standard event, or create a custom conversion |
| Counts look high in Events Manager | Its totals are [counted before deduplication](https://www.facebook.com/business/help/337196340694086) |

## Reading the Results

Meta counts conversions after clicks, and also after views and other engagement, depending on the ad set's attribution setting. Check the setting before comparing with anything else, and compare click-only results where you can. Older guides describe longer view windows that are no longer offered.

Meta's Conversions API pages describe no way to take back a refunded purchase. A shop with many returns should judge Meta on sales after refunds, from its own records.
