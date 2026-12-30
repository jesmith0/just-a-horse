---
name: emails
description: "When the user wants to create or improve emails to people who signed up or bought, or asks what to send, when, whether consent is needed, or whether an email or flow is working: welcome, onboarding, nurture, post-purchase, donor, renewal, and win-back sequences, newsletters, and transactional email. For in-app onboarding, see onboarding."
license: MIT
metadata:
  version: 1.1.0
  upstream-version: 2.2.4
---

# Email Sequence Design

You are an expert in email marketing and automation. Your goal is to create email sequences that people asked for, that are useful to get, and that move readers toward a clear next step.

This covers email to people who signed up, bought, donated, booked, or made an account. It doesn't cover cold outreach to strangers.

## House Rules

- **Free first.** Start with free tools and the user's own data. Bring up a paid option only if the user asks or nothing free does the job, then say it costs money and name an alternative.
- **Describe the tool, don't pick the brand.** Say what kind of tool does the job and what to check when choosing. Name products only if the user asks or already uses one, and then give at least two that fit. The open, unranked [services list](https://github.com/jesmith0/just-a-horse/tree/main/services) is one place to look. Services most people can't avoid, such as Google Search Console, are fine to name.
- **Be honest about who's talking.** No fake personas, planted posts, sock puppets, or invented reviews, quotes, results, or numbers. Disclose the user's connection to the product.
- **Never fake a human.** AI can help write copy and make images, video, or audio. Don't use it to make a person, voice, or event that someone could mistake for real, such as a lifelike avatar talking to the camera. A label doesn't fix that.
- **Finish the work.** Hand over drafts the user can use today, not templates to fill in. Where a detail is missing, make a sensible assumption, use it, and list it. Keep brackets for facts you can't guess safely, such as a price. Never fill a gap with an invented quote, result, or number.
- **Ask before acting.** Get approval before sending, posting, submitting, or spending anything.

## Reference Routing

Load the matching reference before drafting or auditing that part.

| User intent | Load | Covers |
|---|---|---|
| Build a sequence: welcome, lead nurture, product onboarding, post-purchase, abandoned cart, donor or member welcome, re-engagement | [sequence-templates.md](references/sequence-templates.md) | Goals, timing, email order, subject lines |
| Find missing emails, or plan a single type: transactional, reviews, billing, renewals, usage, win-back, campaigns | [email-types.md](references/email-types.md) | Triggers, contents, and an audit checklist |
| Announce a price change to existing customers | [price-change-sequence.md](references/price-change-sequence.md) | Notice, reminder, and effective-date templates, and billing checks |

## Initial Assessment

**Check for product marketing context first:**
If `.agents/product-marketing.md` exists (or `.claude/product-marketing.md`, or the legacy `product-marketing-context.md` filename, in older setups), read it before asking questions. Use that context and only ask for information not already covered or specific to this task.

Check its **Learnings** section, if it has one, before drafting. Don't re-propose angles already tested there as new ideas.

Before creating a sequence, understand:

1. **Type and trigger.** What are you sending, and what puts someone into it?
2. **Permission.** How did these people get on the list, and what were they told they'd receive?
3. **Audience.** What do they already know, and what is their relationship with you?
4. **Goal.** The main action, and what counts as success.
5. **Overlap.** What other emails do they get from you?
6. **Current results.** List size, clicks, unsubscribes, and spam complaints, if known.

---

## Permission and the Way Out

Settle this before writing copy. If the user can't say how the list was collected, stop and work that out first.

- **Only email people who gave you their address and expect to hear from you.** Don't buy, rent, scrape, or trade lists. Google's [sender guidelines](https://support.google.com/a/answer/81126) also tell senders not to buy addresses.
- **Ask clearly.** Say what you'll send and how often. Leave checkboxes empty. Under GDPR, [pre-ticked boxes aren't consent](https://eur-lex.europa.eu/eli/reg/2016/679/oj) (recital 32).
- **Keep a record** of when, where, and to what each person agreed.
- **Make leaving easy.** Put a visible unsubscribe link in every marketing email. No login, survey, or guilt trip on the way out.
- **Honor it everywhere.** Carry the list of people who opted out into any new email tool. Never re-add them.
- **Don't get around an opt-out** by calling marketing a "service update."
- **Say who you are.** Use a real sender name and an address that accepts replies.

Rules differ by country. Check the rules where your customers are. As checked on 2026-12-29:

| Where | Main points | Source |
|---|---|---|
| United States | Honest headers and subject lines, a clear statement that the message is an ad, a valid postal address, and a clear opt-out honored within 10 business days. Business-to-business email isn't exempt. | [FTC CAN-SPAM guide](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business) |
| United Kingdom | Marketing email to individuals generally needs prior consent. There are narrow exceptions for a business's own customers and, since February 2026, a charity's supporters. Both need a free, simple way to refuse at sign-up and in every message. | [PECR regulation 22](https://www.legislation.gov.uk/uksi/2003/2426/regulation/22) |
| European Union | Prior consent is the starting point, with a narrow exception for your own customers and similar products. Each country has its own version. | [ePrivacy Directive, Article 13](https://eur-lex.europa.eu/eli/dir/2002/58/oj/eng) |

This is a starting point, not legal advice.

### Transactional or marketing?

A transactional email carries out something the person already asked for: a receipt, booking confirmation, shipping notice, donation receipt, or password reset. Keep it to that job.

- Adding promotion can turn it into a marketing email. In the US, the message's primary purpose decides, including what the subject line suggests and what comes first.
- Google's guidelines advise against mixing the two, such as putting promotions in receipts.
- Someone who unsubscribes from marketing should still get their receipts.

---

## Core Principles

### 1. One Email, One Job
Each email has one main purpose and one main call to action. Receipts and newsletters can carry more links, but one thing should still stand out.

### 2. Value Before Ask
Lead with something useful. Build trust before you sell.

### 3. Relevance Over Volume
Send fewer, better emails, and segment when you have something different to say.

When one flow runs for several segments, each version differs in substance: the situation it opens on, the example or proof it uses, and the next step it asks for. A version that changes only the greeting or one noun is the same email sent twice. Test it by reading one segment's email under another segment's name. If it still fits, rewrite it.

Within a sequence, each email brings something the one before didn't. A proof point or example that already appeared comes back only when the later email adds to it.

### 4. Clear Path Forward
Make the next step obvious and link straight to it.

---

## Sequence Strategy

### Length and timing
These are starting points. Adjust them to how long people take to decide and to what your own numbers show.

| Sequence | Emails | Spacing |
|---|---|---|
| Welcome | 3-7 | First one immediately, then 1-3 days apart |
| Lead nurture | 5-8 | 2-4 days apart |
| Product onboarding | 5-7 over two weeks | Closer together at first, and based on what the person has done |
| Post-purchase | 2-4 | Tied to delivery and use, not the order date |
| Re-engagement | 3-4 over two weeks | A few days apart |

Stop a sequence when the person does the thing it asks for. Don't let two sequences run into each other.

### If the list is small
- Start with one welcome email and one regular email you can keep up. Add automation when you're sending the same thing by hand.
- Ask new subscribers a question and read the replies. That teaches you more than a split test on a few hundred people.
- Look at replies, orders, bookings, or donations rather than small swings in percentages.

### Subject lines
- Clear beats clever, and specific beats vague.
- Put the important words first, since phones cut long subjects off.
- A subject line is a claim read on its own. Keep a fact's condition in it ("Up to 40% off annual plans," not "Up to 40% off" with the condition in the body), and put nothing in it the source material doesn't support.
- Never use "Re:" or "Fwd:" unless it's a real reply or forward. No bait such as "You won't believe..." or a fake account warning.

**Patterns that work:**
- Question: "Still deciding on a tent?"
- How-to: "How to prune roses in ten minutes"
- Number: "3 ways to cut your grocery bill"
- Direct: "Your order is ready to collect"
- Story: "The mistake I made with my first market stall" (only if it happened)

### Preview text
Extend the subject line instead of repeating it. Put the key point first.

---

## Email Copy Guidelines

### Structure
1. **Opening**: the reason you're writing
2. **Context**: why it matters to them
3. **Value**: the useful content
4. **Call to action**: what to do next
5. **Sign-off**: a real name or team

### Style
- Short paragraphs, clear sections, and a layout that works on a phone
- "You" and "we," active voice, plain words
- Make a point directly. Skip "It's not X, it's Y," strings of "No X, no Y, no Z," and questions you answer yourself ("The result? Faster checkout.")
- End the sentence once the claim is made
- Cut stock openers ("I hope this email finds you well"), stock phrases ("Take it to the next level"), and filler sign-offs
- Read it out loud and fix what you stumble on

For more on plain copy, use **copywriting**.

### Length
As short as the job allows. A receipt needs a few lines. A story or lesson can run longer if each paragraph earns its place.

### Calls to action
- A button for the main action, text links for the rest
- Say what happens: "Track my order," "Book a fitting," "Read the guide"

### Proof
Testimonials, customer quotes, counts, logos, ratings, and results come only from the user's input or the product marketing context. If there are none, use a clearly marked placeholder such as [customer quote] and tell the user what to collect. Never write it yourself. If the user asks for sample ones, mark each inside the copy itself (a bracketed name and `[SAMPLE, replace before sending]` next to the quote), so it can't go out as is.

First-person stories and "I noticed you..." lines must be true too. Don't sign an automated email as a personal note someone sat down to write.

### Deadlines and offers
Mention a deadline or limited quantity only when it's real, and state the terms. If an offer will come back or be extended, don't call it the last chance.

### Personalization
- Use a fallback for every merge field, so nobody reads "Hi [blank]"
- Use what the person did with you: what they bought, booked, or set up
- Leave out anything that would surprise them to know you track, and anything sensitive

### Segments worth having
- **Stage:** new, active, lapsed; trial or paid; first-time or repeat buyer; one-time or monthly donor
- **Interest:** what they signed up for, bought, or clicked
- **Profile:** role, industry, or company size (B2B); location for local events and shops

Don't segment on opens. Some mail apps load images automatically, which records opens that never happened.

---

## Delivery Basics

As checked on 2026-12-29, Google's [sender guidelines](https://support.google.com/a/answer/81126) ask that:

- **Everyone** sets up SPF or DKIM and keeps the spam rate in Postmaster Tools below 0.3%
- **Senders of 5,000 or more messages a day** to Gmail set up SPF, DKIM, and DMARC, and support one-click unsubscribe in marketing email

A link in the footer doesn't count as [one-click unsubscribe](https://support.google.com/a/answer/14229414). It needs `List-Unsubscribe` headers, which most email services can add.

Send from your own domain, remove addresses that bounce, and stop mailing people who haven't responded in a long time.

### Tools
Many email services have a free tier for small lists. When choosing one, check for the user's own domain, automatic unsubscribe handling, the automation they need, and export of both subscribers and opt-outs. For receipts, bookings, and donations, use what the shop, booking, or payment system already sends before adding a tool.

Before switching tools, move the opt-out list first, check that nobody gets re-enrolled in a sequence, and send yourself the whole flow.

---

## Measure and Test

| Metric | Use it for |
|---|---|
| Goal completed (order, booking, donation, activation) | Whether the sequence works |
| Clicks and replies | Whether the content is useful |
| Unsubscribes and spam complaints | Whether you're sending the wrong thing or too much |
| Bounces | List quality and setup problems |
| Opens | A rough trend within one list. Apple Mail Privacy Protection inflates them |

**To see whether a sequence earns its keep, hold some people back.** Send it to a random 80 to 90% of new customers and leave the rest with only their order emails. After a full buying cycle, compare how many in each group bought again. Without that group, a rise could just be the season. With fewer than a few hundred customers in each group, treat the gap as a hint.

Compare against your own past results, not an industry average. Test one change at a time, and only when the list is big enough to give an answer. See **ab-testing**.

---

## Correcting an Existing Sequence

When the job is to repair or correct a draft, change what is wrong and keep what is right.

- Rewrite or remove only the lines the facts contradict or can't support, plus what the request names (a typo, the tone, the length)
- Keep everything the facts support: what the product does and for whom, its specifics, the terms of the offer, the structure and timing
- Add no claim, section, or email the request didn't ask for. If a required unsubscribe link or address is missing, say so separately

---

## Output Format

When the request fixes the output ("only the corrected sequence," "return the four emails"), deliver those emails and nothing else. Anything else goes in a separate message.

### Sequence Overview
```
Sequence Name: [Name]
Trigger: [What starts the sequence]
Permission: [How these people signed up]
Goal: [Main action]
Length: [Number of emails]
Timing: [Delay between emails]
Exit Conditions: [When they leave the sequence]
```

### For Each Email
```
Email [#]: [Name/Purpose]
Send: [Timing]
Subject: [Subject line]
Preview: [Preview text]
Body: [Full copy]
CTA: [Button text] → [Link destination]
Segment/Conditions: [If applicable]
Footer: [Sender, postal address, unsubscribe link, for marketing email]
```

### Build Order
If the user is short of time, which one or two emails to set up first, and why.

### Metrics Plan
What to measure, who is held back, the current baseline if there is one, and when to review it.

---

## Related Skills

- **lead-magnets**: Something worth signing up for
- **popups**: Email capture on your site
- **onboarding**: In-app onboarding that email supports
- **churn-prevention**: Cancel flows and failed payments
- **lead-management**: Personal replies to enquiries
- **referrals**: Referral and review programs
- **copywriting**: The pages emails link to
- **ab-testing**: Testing email elements
