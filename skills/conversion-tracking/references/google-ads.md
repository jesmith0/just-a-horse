# Google Ads

Checked against Google's help pages in December 2026 unless noted. Menu names move, so describe the goal as well as the click. Set up consent mode first (see the **analytics** skill).

## Setup

1. **Look for an existing action.** In Goals > Conversions > Summary, check nothing already counts this outcome, including a key event imported from GA4.
2. **Create the action** for a website, set up by hand in code. Google's scan may suggest counting page visits, which isn't the same as a confirmed lead.
3. **Set it up:**
   - **Count:** [One for leads, Every for purchases](https://support.google.com/google-ads/answer/3438531).
   - **Primary or Secondary:** Primary can steer bidding. Secondary is for watching only. Keep one Primary per real outcome.
   - **Click window:** 30 days by default, [adjustable up to 90](https://support.google.com/google-ads/answer/3123169) for some sources. Match it to how long people take to decide.
   - **Value:** the real order total, or an honest estimate for a lead.
4. **Copy the conversion ID and label** from the action's tag setup.
5. **Check auto-tagging:** Admin > Account settings > Auto-tagging. It adds the click ID (`gclid`) to your landing page address. Your redirects must [keep it](https://support.google.com/google-ads/answer/3095550).
6. **Install one way only.**

**With Tag Manager:** a Conversion Linker tag on all pages, then a Google Ads Conversion Tracking tag with the ID and label, fired by your confirmed-success event. Preview, test, then publish. Unpublished work is a common reason for "nothing records".

**Without Tag Manager:** the Google tag on every page, then this when the outcome is confirmed:

```javascript
gtag('event', 'conversion', {
  send_to: 'AW-CONVERSION_ID/CONVERSION_LABEL',
  value: 120.50,
  currency: 'USD',
  transaction_id: 'ORDER-1234'
});
```

The [transaction ID](https://support.google.com/google-ads/answer/6386790) stops the same order counting twice. Make it unique per order, up to 64 characters, with nothing that identifies the customer.

## Enhanced Conversions

[Enhanced conversions](https://support.google.com/google-ads/answer/9888656) send a hashed email, phone number, or address with the conversion so Google can match it to a signed-in account. It's free and optional. Since April 2026 the web and leads versions share one setting.

Before turning it on:

- Accept Google's customer data terms, and [tell customers you share their data](https://support.google.com/google-ads/answer/7475709) with companies that measure ads for you. Get consent where the law requires it.
- Don't use it for sensitive categories such as health, religion, dating, or money trouble, or for children under 13.
- Make sure it follows the visitor's ad choice, like every other tag.

It improves matching for people who agreed. It isn't a way to count people who didn't. For the same reason, leave Google's `url_passthrough` setting off: it [carries ad click details from page to page when ad storage is denied](https://developers.google.com/tag-platform/devguides/consent).

## Phone Calls

| Option | Counts | Cost | Notes |
|---|---|---|---|
| Tap on a phone link | Intent, not calls | Free | Works anywhere. Keep it Secondary once real call tracking is on |
| Calls from ads | Calls made from the ad itself | Free | Needs call reporting on and an eligible country |
| Calls from the website | Calls to a Google forwarding number shown after an ad click | Free | [Eligible countries only](https://support.google.com/google-ads/answer/6095883). You set the minimum call length |
| Import from your call log | Calls that became jobs | Free, plus your time | Best signal of quality |
| Call tracking service | Calls from every channel | Paid | Only if you need more than Google Ads. Recording calls has its own consent rules |

For website calls, the number in the tag must match the number on the page, as real text rather than an image, in national format with no plus sign in Tag Manager. Don't run it alongside another tool that swaps numbers. To test, click your own ad (this costs a click) and check that the number changes, including the number the phone link dials. Delete the `gwcc` cookie before testing again.

### Set Up Calls for a Business Where Most People Phone

1. **Calls from ads.** Turn on call reporting in account settings, add your number as a call asset, and create a "calls from ads" conversion action.
2. **Calls from the website.** Create a "calls to a number on your website" action. Enter the number exactly as the page shows it, and set the minimum length.
3. **Install it.** You need the Google tag on every page and the [phone snippet](https://support.google.com/google-ads/answer/6095883) on every page that shows the number. Google's standard snippet handles one number per page. Tag Manager has a tag for it too.
4. **Set what steers bidding.** Real calls and confirmed forms are Primary. Taps on the phone link become Secondary on the same day, or one caller counts twice.
5. **Set Count to One** for each call action, so a customer who rings back isn't counted again.
6. **Test** as described above. Let the call run past the minimum length, then look for it in the call report the next day.
7. **Keep a job log.** One row per enquiry: date, name, phone or form, how they heard, booked or not, value. This is the number to run the business on: ad spend ÷ booked jobs that came from ads.

**Warn the user before the change.** The reported total will fall, because taps and duplicates are leaving it. Nothing got worse. If bidding uses a target cost per conversion, that target was set on the inflated count, so review it after two to four weeks of clean numbers instead of on day one.

Pick the minimum length from your own calls. A pizza shop may take an order in 30 seconds. A law firm's real enquiries run longer.

No forwarding numbers in your country? Ask callers how they found you and keep a tally.

## Sending Back What Happened Next

If a form fill is only the start, tell Google which leads became customers.

1. **Save the click ID with the lead.** Where the visitor agreed to ad tracking, put `gclid` in a hidden form field. It's case-sensitive, so don't let a tool change it.
2. **Record the outcome** and date in your CRM or a spreadsheet.
3. **Upload it.** Google's [Data Manager](https://support.google.com/google-ads/answer/2998031) takes files and connected apps. Developers use the Data Manager API: since 15 June 2026 these uploads are being moved there and blocked in the Google Ads API. Wait [4 to 6 hours](https://support.google.com/google-ads/answer/7012522) after creating the action before the first upload, and don't leave results more than 90 days.
4. **Start as Secondary.** Make it Primary only if volume supports it. Google says to judge Target CPA over at least [30 conversions](https://support.google.com/google-ads/answer/6268632), and Target ROAS for Search and Shopping needs [15 in 30 days](https://support.google.com/google-ads/answer/6268637).

With few sales, keep the lead as the conversion and give better leads a higher value.

**Refunds:** [adjust the conversion](https://support.google.com/google-ads/answer/7686447). *Restate* changes the value and *retract* removes it. You need the order ID, and a retracted conversion can't be adjusted again.

## Reading the Status

| Status | Meaning | Do this |
|---|---|---|
| Unverified | Google hasn't seen the tag yet | Normal for a few hours. After that, test with Tag Assistant |
| No recent conversions | Tag seen, nothing recorded in 7 days | Check that ads are running before blaming the tag |
| Recording | Working | Confirm the count against real leads |
| Tag inactive | Tag no longer seen, nothing in 7 days | Hover for the last-seen date, then ask what changed |
| Needs attention | Partly working | Open the diagnostics |

Hover over a problem status and choose **Troubleshoot** to [test it in Tag Assistant](https://support.google.com/google-ads/answer/10989978). The status can take about 30 minutes to update afterwards.

## Common Faults

- **Tag never fires on the real form.** The trigger watches for a page or event that doesn't happen. See [conversion-moments.md](conversion-moments.md).
- **Tag works, nothing records.** Wrong ID or label, the wrong account, or the test had no ad click behind it. Website conversions count only after one.
- **No click ID on the page.** Auto-tagging is off or a redirect strips it. Visit `yoursite.com/page?gclid=TEST123` and see whether it survives.
- **Fires after consent is given but shows as denied.** The banner never sends its update to Google. Check the Consent tab in Tag Assistant.
- **Double counting.** A website tag and a GA4 import are both Primary. Keep one.
- **Numbers grow after the fact.** Google books a conversion to the [date of the click](https://support.google.com/google-ads/answer/6270625), so recent days fill in later. Use the "by conv. time" columns to compare with your order book.
- **Bidding ignores it.** The action is Secondary, or the campaign's goals leave it out.
