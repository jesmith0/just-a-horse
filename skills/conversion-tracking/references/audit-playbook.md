# Checking and Debugging Tracking

Work in this order and stop when the evidence explains the problem.

## 1. Date It

When did the numbers change? Compare that date with theme or plugin updates, a new cookie banner, Tag Manager publishes, checkout changes, domain moves, and paused campaigns. A sudden drop has a cause with a date. A slow drift usually doesn't come from the tag.

## 2. Compare With Reality

Count real outcomes for one closed week: orders, form entries, bookings, answered calls. Compare with the platform for the same dates and time zone.

| Result | Points to |
|---|---|
| Platform higher than reality | Duplicates, firing on clicks, refreshes, or bots |
| Platform at zero | A broken tag, a missing goal, or consent never passed on |
| Platform lower | Often normal: not every sale comes from ads, and some visitors decline |
| Reality fell too | Not a tracking problem |

**When the platform is higher, split the total before guessing.** Segment conversions by action, then line each one up with its own record: form conversions with form entries, calls with the phone log. Example (made up): 80 conversions against 30 form entries means at least 50 came from something else, usually phone taps, page views, or repeats.

This is also the only honest measure of what you're missing. Don't quote general figures for ad blockers or lost conversions. Measure your own gap and watch whether it changes.

## 3. Read the Site

Check the landing page, the form or checkout, and the thank-you page for the codes listed in [conversion-moments.md](conversion-moments.md#reading-a-site-from-outside). Note duplicates, IDs that belong to someone else, and code that appears on some pages only. With access to the site's code, read the form's success branch.

## 4. Test Consent

In a private window, watch the browser's Network tab and check three cases: no choice made, declined, accepted.

- Ad requests before a choice, where consent is required, are a finding even if tracking "works". Report it first.
- Google requests carry a `gcs` value. `G100` means ad and analytics storage are denied, `G111` means both are granted. If it stays `G100` after accepting, the banner isn't passing the choice on.
- **Google's [basic consent mode](https://developers.google.com/tag-platform/security/concepts/consent-mode) sends nothing until the visitor agrees. Advanced mode sends cookieless signals even after a no.** Tell the user which one they have. Basic is the choice that matches what most people think declining means.

## 5. Follow One Conversion

With permission, complete one marked test.

1. Land with a test click ID, such as `?gclid=TEST123`. Does it survive redirects?
2. Accept the banner.
3. Submit. Does the success event appear once?
4. Does a request leave for the platform? Look for `googleadservices.com/pagead/conversion`, `facebook.com/tr` with `ev=`, `analytics.tiktok.com`, `px.ads.linkedin.com`, `bat.bing.com/action`.
5. Does it show in the platform's test view?
6. Refresh the thank-you page. Does anything fire again?
7. Submit with a mistake in the form. Nothing should fire.

The first step that fails is where to look.

## 6. Check the Account

Ask the user to read these out if you don't have access:

- Does the conversion or goal exist, and what's its status?
- Google: count setting, Primary or Secondary, auto-tagging, campaign goals.
- Meta and TikTok: Test Events and Diagnostics.
- LinkedIn: is the conversion attached to the ad sets?
- Microsoft: is there a goal, and does it match the event name?
- Anything sent by an app, a CRM, or an upload?

## Why Two Tools Disagree

Line up the dates, time zone, currency, and definition before calling anything broken.

| Reason | Effect |
|---|---|
| Google Ads counts on the click date, GA4 on the conversion date | Recent days look low in Google Ads, then rise |
| Each tool uses its own time window | A sale on day 10 may count in one and not another |
| Ad platforms can count views as well as clicks | Platform totals run above analytics |
| Each platform credits itself | Adding platforms together counts sales twice |
| GA4 shares credit across channels | Ads get less credit there |
| Some conversions are modeled | A platform number may include estimates |
| Consent and blocking | Every browser-based tool misses some people |
| One per lead or every event | The same person can count once or several times |

Google notes that Ads and Analytics can differ by [roughly 20%](https://support.google.com/google-ads/answer/6270625) from attribution alone. Look closer when a platform reads zero, reports more than really happened, or the gap changes suddenly. Leave the last few days out of any comparison.

Which channel deserves credit is a separate question. See the **attribution** skill.

## Conversions With No Real Leads

Check the form tool's own entries before blaming tracking. The email may be landing in spam. Then look for bots (nonsense names, bursts of entries, very high conversion rates from one placement), test entries, and triggers that fire on a click. Add a hidden honeypot field or a spam check, and count only submissions that pass it.

## Reporting

Mark each check pass, fail, unknown, or not applicable. Unknown isn't a fail. Then sort the fixes:

1. **Consent faults,** whatever they do to the numbers
2. **Settings,** such as a missing goal or the wrong count
3. **Site changes,** such as a wrong trigger or a duplicate tag
4. **Limits nobody can fix,** which belong in the report so they aren't mistaken for faults

Say what you didn't check. Use the report layout in the main skill file.
