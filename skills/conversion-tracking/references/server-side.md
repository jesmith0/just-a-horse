# Sending From a Server

A server send reports a conversion from your shop, CRM, or website backend instead of the visitor's browser. Most small sites don't need one. This page helps decide, then covers the parts that go wrong.

## What It's For

Good reasons:

- **The browser never sees the outcome.** A quote accepted by phone, a trial that became a subscription, a sale in the shop.
- **The outcome comes weeks later** and you want ads judged on customers rather than enquiries.
- **Accuracy.** The order record knows the true value, and that payment cleared.
- **Control.** You choose exactly which fields leave your systems.

Not a reason:

- **Counting people who said no,** or whose browser or ad blocker stopped the tag. A server changes the route the data takes, not whether you may send it. Skip any product or setting sold on "bypassing" blockers, disguising scripts as your own, or making cookies outlast browser limits. [Safari limits](https://webkit.org/tracking-prevention/) script-set cookies to 7 days, or 24 hours when the link carries a click ID. Accept that and report the gap.

## Do You Need It?

| Situation | Do this |
|---|---|
| Shop on a hosted platform | Use the platform's own Google and Meta apps. See [ecommerce-platforms.md](ecommerce-platforms.md) |
| Leads from a website form, one or two ad platforms | Browser tag, plus a monthly check against the real lead count |
| Sales close later by phone, email, or in person | Upload results from a spreadsheet or CRM |
| Form or booking tool in a frame | Its embed event or redirect. If neither works, its webhook |
| Custom site with a developer | Direct platform API from the order or signup code |
| Several platforms, high volume, technical team | Server-side Tag Manager or a customer data platform |

Check for a free built-in route first. Many shop, CRM, and form tools connect to Google or Meta directly. A real server connection asks you to sign in or paste an access token. A box that only asks for a Pixel ID is a browser tag.

Costs to weigh honestly: direct APIs are free but someone must maintain them. Server-side Tag Manager needs paid hosting and technical upkeep. Automation tools and managed tracking services charge monthly. Whatever you choose, know who will notice when it stops.

## Rules for Every Server Send

1. **Store consent with the record.** When someone orders or enquires, save their ad-tracking choice, the time, and the banner version. Check it before sending. No record means don't send.
2. **Respect changes.** If someone withdraws consent or asks for deletion, stop sending and follow through with the platforms where the law requires it.
3. **Send the minimum.** Event, time, value, order ID, and one or two matching fields the customer gave you. Never message text, health details, or anything about children.
4. **Hash as each platform specifies,** and still treat it as personal data. Cleaning rules differ by platform, so use its official library if there is one.
5. **Share one event ID** between browser and server, or use only one sender.
6. **Trigger on the real outcome,** such as payment confirmed, not order started.
7. **Keep tokens on the server.** Never in page code or a shared document.
8. **Don't let tracking break the business.** Send after the order is saved, with a time limit, and carry on if it fails.
9. **Log what happened without personal details:** event ID, platform, accepted or rejected. Check the log weekly.

## Limits by Platform

Checked December 2026.

| Platform | Oldest event accepted | Match on |
|---|---|---|
| Google Ads | Send within 90 days of the click | Order ID plus conversion action |
| Meta | 7 days for web, 62 for in-store | `event_name` and `event_id`, within 48 hours |
| TikTok | Check current documentation | `event` and `event_id`, within 48 hours |
| LinkedIn | 90 days | `eventId`, with one rule per source |
| Microsoft | 90 days | `eventId` and `eventName` on the same tag |

## Reporting Results After the Lead

This suits trades, agencies, B2B teams, and anyone who quotes before selling.

1. Keep the click ID with the enquiry, if the person agreed to ad tracking.
2. Mark each lead as won, lost, or junk, with a date and value.
3. Upload weekly.

Then pick the use:

- **Reporting only.** Works at any size. Shows which campaigns bring customers rather than form fills.
- **Values on leads.** The lead stays the conversion, and better kinds of lead get a higher value. Good when sales are few.
- **Bidding on sales.** Only when enough sales close inside the platform's window. Ten a month usually isn't enough.

If you can't do any of this, compare won jobs with the "how did you hear about us?" answers each month. See the **attribution** skill.
