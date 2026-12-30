# Sending Setup

The goal is for honest mail to arrive and be recognized. For a handful of messages a day, a normal business mailbox is enough. Provider rules here were checked in December 2026.

## Use Your Real Domain

Send from an address people can connect to the business: `tom@reyesroofing.example`. The domain should lead to a real website with contact details.

Don't register similar-looking domains for outreach, rotate mailboxes, join warm-up networks, or scramble the wording to look unique. Those exist to get around provider limits and filters. If the main domain would be at risk from the campaign, the recipients or the message need changing.

**If outreach must be kept apart from client mail,** use a clearly named subdomain of the real domain, such as `hello.reyesroofing.example`, with its own authentication. Recipients can still see who it is. It lowers the risk to everyday mail but doesn't remove it, because providers may also judge the main domain.

Many outreach guides suggest separate domains and warm-up tools instead. If the user asks, explain the trade: more volume, in return for mail that's harder to trace to the business and practices providers try to filter out.

A business that also sends newsletters or receipts can keep them on a clearly named subdomain, such as `news.reyesroofing.example`.

## Authenticate It

| Record | What it does |
|---|---|
| **SPF** | Lists the services allowed to send for your domain |
| **DKIM** | Signs messages so changes can be detected |
| **DMARC** | Ties SPF or DKIM to the visible From address, and says what to do with failures |

1. List each service that sends as your domain: mailbox, invoices, booking system, newsletter.
2. Follow each provider's instructions for SPF and DKIM. A domain should have a single SPF record that covers them all.
3. Publish a DMARC record. `v=DMARC1; p=none` starts without affecting delivery. Add a reporting address if someone will read the reports.
4. Send a test to accounts at different providers. In Gmail, open "Show original" and check that SPF, DKIM, and DMARC pass.
5. Once all real mail passes, consider moving DMARC to `quarantine` or `reject`, so others can't send as you.

If someone else manages the website or email, send them this list. A wrong DNS change can stop all mail, so note the old values first.

## If the User Wants More Volume

Work out what they can really do, then show a route.

1. **Time sets the limit.** Emails a day × minutes each to research, check, and answer. At 6 minutes, 300 a day is 30 hours of work. One person with 90 minutes can do about 15.
2. **Raise it in steps.** For example, 10 a day for two weeks, then 15, then 25. Go up only if people reply usefully, almost nothing bounces, and nobody complains. These are cautious starting points, not provider limits.
3. **Add people, not hidden mailboxes.** Three colleagues who each write to 15 people a day from their own named mailbox can reach about 900 a month.
4. **Work back from the goal.** If they need three new clients and expect 1 in 100 first emails to become one, that's 300 people, or about four weeks at 15 each working day. Label the rate as a guess until they have their own.
5. **Use other routes for the rest:** past clients, introductions, calls where allowed, events, partners, or ads.

Give the user a week-by-week table with their own numbers.

## Provider Rules

| Provider | Everyone | At about 5,000 a day or more to its personal accounts |
|---|---|---|
| **[Gmail](https://support.google.com/a/answer/81126)** | SPF or DKIM, valid DNS records, TLS, spam rate under 0.3% | SPF, DKIM, and DMARC, plus one-click unsubscribe for marketing and subscribed mail |
| **[Yahoo](https://senders.yahooinc.com/best-practices/)** | SPF or DKIM, valid DNS records, spam rate under 0.3% | SPF, DKIM, and DMARC, one-click unsubscribe, opt-outs honored within 2 days |
| **[Microsoft](https://support.microsoft.com/en-us/outlook/fix-ndr-error-550-5-7-515-in-outlook-com)** (Outlook.com, Hotmail, Live, MSN) | Follow the same practice | SPF, DKIM, and DMARC. Mail that fails can be rejected with error `550 5.7.515` |

- **Set up all three records at any volume.** It's free, and it protects the domain.
- **Google recommends a spam rate below 0.1%** and says never to reach 0.3%. At small volumes, a single complaint matters: one in 300 messages is already 0.33%.
- **Gmail's guidelines say not to send to people who didn't sign up, and not to buy addresses.** They cover personal Gmail accounts and [don't apply to mail sent to Google Workspace accounts](https://support.google.com/a/answer/14229414). Leave personal addresses out of cold outreach.
- **Gmail's bulk-sender status is permanent** once a domain reaches it.
- Mailbox and sending services have their own rules too. Many newsletter tools ban cold email, so read the acceptable use policy first.

Outreach that comes anywhere near these volumes is outside what this skill covers.

## Format

- Plain text or very simple formatting
- A normal signature: name, business, phone, website, postal address
- A link to your own site with its full address, not a shortened link
- No tracking pixel
- An opt-out line. A reply works for one-to-one mail. Test that someone reads the mailbox it goes to

## If Mail Goes to Spam or Bounces

1. **Read the bounce.** The code and text usually say whether the address doesn't exist, authentication failed, or the message was blocked.
2. **Check authentication** with a new test message.
3. **Check reputation.** Google Postmaster Tools is free, but small senders may see little data. Microsoft offers its own sender tools.
4. **Pause the outreach.** Look at bounces, opt-outs, and who was contacted.
5. **Fix the cause:** correct the DNS, remove old addresses, narrow the list, or rewrite a misleading message.
6. **Restart slowly**, with people likely to recognize the reason for writing.

Swapping words such as "free" for odd substitutes doesn't fix delivery. Write the offer plainly.

Pause straight away after any spam complaint, or when more than one or two addresses in a small batch bounce.
