# TikTok, LinkedIn, and Microsoft Ads

Checked against each platform's own pages in December 2026 unless noted. For all three: install one tag, tie it to ad consent, fire on confirmed success, and create the conversion or goal in the platform.

## TikTok

1. **Create the pixel** in Events Manager. Reuse one if it exists.
2. **Install the base code** on every page, or use TikTok's Tag Manager template or your shop platform's integration. Load it only after ad consent where that's required.
3. **Fire the event:**

```javascript
ttq.track('SubmitForm', {}, { event_id: 'enquiry-1234' });
```

   Pick from TikTok's [standard events](https://ads.tiktok.com/help/article/standard-events-parameters): `SubmitForm`, `Schedule`, `Contact`, `CompleteRegistration`, `Purchase`, and others. "Lead" is the objective `SubmitForm` supports, not an event on that list.

4. **Test** in Events Manager > Test Events. The view can be filtered to [browser or server events](https://ads.tiktok.com/help/article/tiktok-events-manager-monitor-and-diagnose). The Diagnostics tab lists problems.

**Events API (server).** Send the same event name and `event_id` as the pixel. TikTok [keeps the first copy](https://ads.tiktok.com/help/article/event-deduplication) and merges matches that arrive between 5 minutes and 48 hours later.

## LinkedIn

Mostly useful for B2B, recruitment, and professional education.

1. **Install the Insight Tag** on every page, after ad consent where required. Leave it off pages about [specific health or financial products](https://www.linkedin.com/help/lms/answer/a427660).
2. **Create the conversion:** Campaign Manager > Measure > [Conversion tracking](https://www.linkedin.com/help/linkedin/answer/a425606/).
3. **Choose how it counts:**
   - *Page load:* the thank-you page address. "Contains" with a short, stable piece such as `/thank-you` survives extra parameters. "Equals" often doesn't.
   - *Event:* fire it yourself on confirmed success:

```javascript
window.lintrk('track', { conversion_id: 1234567, event_id: 'enquiry-1234' });
```

   Website Actions can also suggest conversions from clicks and page visits. Review them before approving, because a click isn't a lead.

4. **Attach it to the ad sets.** Only [associated campaigns](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/conversions-api) can get credit. If LinkedIn shows zero, check this first.
5. **Check the status.** It stays Unverified until the tag gets traffic.

**Conversions API (server).** Create a separate conversion rule for each source and send the same event ID from both. LinkedIn [keeps the Insight Tag's copy](https://learn.microsoft.com/en-us/linkedin/marketing/conversions/deduplication). Events can be up to 90 days old. One LinkedIn help article says the two sources aren't deduplicated for attribution, which conflicts with its developer documentation, so compare the total with your real lead count.

## Microsoft Ads

1. **Create the UET tag** and [install it on every page](https://learn.microsoft.com/en-us/advertising/guides/universal-event-tracking).
2. **Send consent.** For visitors in the EEA, UK, and Switzerland, Microsoft has [required a consent signal](https://about.ads.microsoft.com/en/blog/post/march-2025/providing-user-consent-signals-on-your-microsoft-campaigns-by-may-5-2025) since 5 May 2025. Set the default before the tag loads, then update it on a yes:

```javascript
window.uetq = window.uetq || [];
window.uetq.push('consent', 'default', { ad_storage: 'denied' });

// Only after the visitor accepts ad tracking:
window.uetq.push('consent', 'update', { ad_storage: 'granted' });
```

3. **Create a conversion goal.** The tag alone records visits. Nothing counts as a conversion until a goal says so.
4. **Match the goal.** For a page goal, use a short stable part of the address. For an event goal, the names must match what you send:

```javascript
window.uetq.push('event', 'submit_lead_form', { event_id: 'enquiry-1234' });
```

5. **Test** with the UET Tag Helper browser extension.

Goals imported from Google Ads still need a working UET tag behind them.

**Conversions API (server).** Use the same tag, `eventId`, and `eventName` as the browser event. Events can be up to [90 days old](https://learn.microsoft.com/en-us/advertising/guides/uet-conversion-api-integration). **If you leave out `adStorageConsent`, Microsoft treats the event as consented.** Always set it from the visitor's recorded choice, and don't send events for people who declined.
