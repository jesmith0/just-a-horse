# Finding the Success Signal

How to tell that a form, booking, or call really happened. Tool details change, so test each one before relying on it.

## Four Patterns

| After submitting | What it means | Fire on |
|---|---|---|
| The browser goes to a new thank-you page | Easiest to track, but refreshes and direct visits can count | That page loading, with a guard (below) |
| A message appears and the address stays the same | Page-view triggers record nothing | The form tool's success event, or the message appearing |
| The form sits in a frame from another company | Your page can't see inside it | The tool's embed event, its redirect to your page, or its webhook |
| The person finishes on another company's site | Your tags aren't there | A redirect back to your site, or the company's webhook |

Multi-step forms count at the last step only. Forms in popups may not exist when the page loads, so listen on the whole document.

If there's no browser event at all, such as an account approved by staff, the send has to come from the server. See [server-side.md](server-side.md).

## Signals by Tool

"Checked" means the tool's own documentation, December 2026. The others come from community guides or support threads, so test them.

| Tool | Success signal | Watch for | Checked |
|---|---|---|---|
| Contact Form 7 | `wpcf7mailsent` on `document` | Not `wpcf7submit`. Works only when the form submits without reloading | [Yes](https://contactform7.com/dom-events/) |
| Gravity Forms | jQuery event `gform_confirmation_loaded` | AJAX forms only. Otherwise redirect to a confirmation page | [Yes](https://docs.gravityforms.com/gform_confirmation_loaded/) |
| Typeform | `onSubmit`, or the `data-tf-on-submit` attribute | Sent only for successful submissions | [Yes](https://www.typeform.com/developers/embed/callbacks/) |
| Calendly | Window message `calendly.event_scheduled` | `date_and_time_selected` isn't a booking | [Yes](https://developer.calendly.com/api-docs/overview/embedding/notifying-the-parent-window) |
| HubSpot (current editor) | `hs-form-event:on-submission:success` on `window` | Older forms send an `onFormSubmitted` message instead | [Yes](https://developers.hubspot.com/docs/api-reference/latest/marketing/forms/global-form-events) |
| WPForms | jQuery event `wpformsAjaxSubmitSuccess` | Needs AJAX submission turned on in the form | [Yes](https://wpforms.com/developers/how-to-open-a-new-link-on-form-submission) |
| Cal.com | Embed event `bookingSuccessfulV2` | Decide whether bookings awaiting approval count | [Yes](https://cal.com/help/embedding/embed-events) |
| Elementor Pro | jQuery event `submit_success` on `document` | Plain `addEventListener` won't catch jQuery events | No |
| Webflow | The `.w-form-done` block becomes visible | Or set a redirect to a thank-you page | No |
| Jotform, Squarespace, Wix, Framer, Tally, others | A redirect to your own thank-you page, if the tool offers one | Check whether the platform has its own ad integration first | No |

For anything not listed, submit a test and see which of the four patterns it follows. A redirect to your own thank-you page is the simplest route for most tools.

## Snippets

Each one pushes the event `lead_confirmed` to Tag Manager, where a **Custom Event** trigger with that name fires the ad tag. Set the tag's consent requirement there. Without Tag Manager, call the platform's own code in place of the push, inside a check that the visitor agreed to ad tracking.

Don't put names, emails, phone numbers, or message text in these events.

**Your own form.** Put the call in the success branch, after the server says yes. The most common fault on hand-built sites is a success branch with no tracking in it.

```javascript
const response = await fetch('/api/contact', { method: 'POST', body: data });
if (response.ok) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: 'lead_confirmed', form_name: 'contact' });
  showThanks();
}
```

**A form tool with a page event** (Contact Form 7 shown):

```javascript
document.addEventListener('wpcf7mailsent', function (e) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: 'lead_confirmed', form_name: 'cf7-' + e.detail.contactFormId });
});
```

For a jQuery event, use `jQuery(document).on('gform_confirmation_loaded', function (e, formId) { ... })`.

**An embedded booking tool** (Calendly shown). Check where the message came from, or any page or extension could fake one:

```javascript
window.addEventListener('message', function (e) {
  if (e.origin !== 'https://calendly.com') return;
  if (!e.data || e.data.event !== 'calendly.event_scheduled') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: 'lead_confirmed', form_name: 'booking' });
});
```

**Phone links.** This counts taps, not answered calls. Say so in reports, and see the call options in [google-ads.md](google-ads.md#phone-calls).

```javascript
document.addEventListener('click', function (e) {
  var link = e.target.closest && e.target.closest('a[href^="tel:"]');
  if (!link) return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: 'phone_click' });
});
```

## Guarding a Thank-You Page

People refresh, bookmark, and share these pages. In order of strength:

1. Fire from the server's confirmation rather than the page address.
2. Include a one-off reference (order or enquiry number) and send it as the transaction or event ID, so repeats are dropped.
3. Set a flag in `sessionStorage` once the event fires, and check it first.

Keep the page out of search results, and never put the person's details in its address.

On sites that change page without reloading (React, Vue, and similar), a normal page-load trigger can miss the thank-you page. Use the History Change trigger or push an event when the submission succeeds.

## Reading a Site From Outside

| Look for | Means |
|---|---|
| `AW-` with `gtag('event', 'conversion'` | Google Ads conversion code. An `AW-` ID alone isn't one |
| `GTM-` | Tag Manager. The conversion tag may be inside |
| `G-` | GA4 |
| `fbq('init'` plus `fbq('track', 'Lead'` or `'Purchase'` | Meta Pixel. `PageView` alone isn't a conversion |
| `ttq.load`, `ttq.track` | TikTok Pixel |
| `_linkedin_partner_id`, `lintrk` | LinkedIn Insight Tag |
| `bat.bing.com`, `uetq` | Microsoft UET tag |
| `gtag('consent', 'default'` | Google consent mode |

A published Tag Manager container can be read at `https://www.googletagmanager.com/gtm.js?id=GTM-XXXXXXX`. `__awct` in it means a Google Ads conversion tag is live. If it's missing, say "no tag is live", not "no tag exists": paused and unpublished tags don't appear. The event name a trigger waits for must match what the page pushes, letter for letter.

You can't tell from outside whether a tag fires on submit, what a server sends, or whether the ad account counts it.
