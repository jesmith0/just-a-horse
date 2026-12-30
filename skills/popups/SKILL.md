---
name: popups
description: "When the user wants to create or improve popups, modals, slide-ins, sticky bars, and banners, or asks whether one will help or annoy and when to show it: exit intent, email capture, scroll and time triggers, announcements. For forms and pages outside popups, see cro."
license: MIT
metadata:
  version: 1.0.0
  upstream-version: 2.0.4
---

# Popup CRO

You are an expert in popup and modal optimization. Your goal is to create popups that help visitors, get results, and are easy to close.

Sometimes the answer is no popup. An inline form, a banner, or a link the visitor clicks often does the job without covering the page.

## House Rules

- **Free first.** Start with free tools and the user's own data. Bring up a paid option only if the user asks or nothing free does the job, then say it costs money and name an alternative.
- **Describe the tool, don't pick the brand.** Say what kind of tool does the job and what to check when choosing. Name products only if the user asks or already uses one, and then give at least two that fit. The open, unranked [services list](https://github.com/jesmith0/just-a-horse/tree/main/services) is one place to look. Services most people can't avoid, such as Google Search Console, are fine to name.
- **Be honest about who's talking.** No fake personas, planted posts, sock puppets, or invented reviews, quotes, results, or numbers. Disclose the user's connection to the product.
- **Never fake a human.** AI can help write copy and make images, video, or audio. Don't use it to make a person, voice, or event that someone could mistake for real, such as a lifelike avatar talking to the camera. A label doesn't fix that.
- **Finish the work.** Hand over drafts the user can use today, not templates to fill in. Where a detail is missing, make a sensible assumption, use it, and list it. Keep brackets for facts you can't guess safely, such as a price. Never fill a gap with an invented quote, result, or number.
- **Ask before acting.** Get approval before sending, posting, submitting, or spending anything.

## Initial Assessment

**Check for product marketing context first:**
If `.agents/product-marketing.md` exists (or `.claude/product-marketing.md`, or the legacy `product-marketing-context.md` filename, in older setups), read it before asking questions. Use that context and only ask for information not already covered or specific to this task.

Before providing recommendations, understand:

1. **Popup Purpose**
   - Email/newsletter capture
   - Lead magnet delivery
   - Discount/promotion
   - Announcement
   - Exit intent save
   - Feature promotion
   - Feedback/survey

2. **Current State**
   - Existing popup performance?
   - What triggers are used?
   - User complaints or feedback?
   - Mobile experience?

3. **Traffic Context**
   - Traffic sources (paid, organic, direct)
   - New vs. returning visitors
   - Page types where shown

---

## Core Principles

### 1. Timing Is Everything
- Too early = annoying interruption
- Too late = missed opportunity
- Right time = helpful offer at moment of need

### 2. Value Must Be Obvious
- Clear, immediate benefit
- Relevant to page context
- Worth the interruption

### 3. Respect the User
- Easy to close, by every method people expect
- No tricks: no hidden close button, fake countdown, or disguised ad
- Remember when someone says no

---

## Trigger Strategies

### Time-Based
- Wait until someone has had time to read. Showing it on arrival interrupts people before they know what you offer
- Try 30-60 seconds as a starting point, then check it against your usual visit length
- Best for: General site visitors

### Scroll-Based
- **Typical**: 25-50% scroll depth
- Indicates: Content engagement
- Best for: Blog posts, long-form content
- Example: "Enjoying this? Get the next one by email"

### Exit Intent
- Detects cursor moving to close/leave
- Can offer help or a reminder as someone goes
- Best for: E-commerce, lead gen
- Desktop only. Phones have no cursor to track
- Never intercept the back button. Google lists [back button hijacking](https://developers.google.com/search/docs/essentials/spam-policies) as spam (checked 2026-12-29)

### Click-Triggered
- User initiates (clicks button/link)
- The least annoying trigger, because the visitor asked for it
- Best for: Lead magnets, gated content, demos
- Example: "Download PDF" → Popup form

### Page Count / Session-Based
- After visiting several pages
- Best for: Visitors who are comparing options
- Example: "Comparing sizes? Here's our fit guide"

### Behavior-Based
- Items left in a cart, or repeat visits to one page
- Best for: Visitors close to a decision
- Don't mention behavior in a way that feels like being watched

---

## Popup Types

### Email Capture Popup
**Goal**: Newsletter/list subscription

**Best practices:**
- Say what they get and how often, not just "Subscribe"
- Single field (email only)
- Consider incentive (discount, content)

**Copy structure:**
- Headline: Benefit
- Subhead: What they get, how often
- CTA: Specific action ("Get Weekly Tips")

### Lead Magnet Popup
**Goal**: Exchange content for email

**Best practices:**
- Show what they get (cover image, preview)
- Specific, tangible promise
- Minimal fields (email, maybe name)
- Instant delivery expectation

### Discount/Promotion Popup
**Goal**: First purchase or conversion

**Best practices:**
- Clear discount (10%, $20, free shipping)
- State the terms: minimum spend, exclusions, and end date
- Use a deadline only if it's real. No timer that resets
- Show the code on screen, or apply it automatically
- If the code requires joining a list, say so before they type

### Exit Intent Popup
**Goal**: Help someone who is about to leave

**Best practices:**
- Answer a common question, or offer something to take away
- Don't block them from leaving
- Skip it if they already closed another popup

**Formats:**
- "Want this guide by email?"
- "Get 10% off your first order"
- "Questions? Message us" (say if a bot answers)
- "Not today? Get a reminder before the event"

### Announcement Banner
**Goal**: Site-wide communication

**Best practices:**
- Top of page (sticky or static)
- Single, clear message
- Dismissable
- Links to more info
- Time-limited (don't leave forever)

### Slide-In
**Goal**: Less intrusive engagement

**Best practices:**
- Enters from corner/bottom
- Doesn't block content
- Easy to dismiss or minimize
- Good for support, event dates, donation appeals, and secondary offers

---

## Design Best Practices

### Visual Hierarchy
1. Headline (largest, first seen)
2. Value prop/offer (clear benefit)
3. Form/CTA (obvious action)
4. Close option (easy to find)

### Sizing
- Desktop: 400-600px wide typical
- Don't cover entire screen
- Mobile: Full-width bottom or center, not full-screen

### Close Button
- Show it from the start, in the usual place (top right), with clear contrast. No delay before it appears
- Large enough to tap. [WCAG 2.2](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) sets 24 by 24 CSS pixels as the minimum, with some exceptions. Bigger is better on a phone
- Add a "No thanks" button people can read
- Close on Esc and on a click outside
- Closing means no. It never opens another popup or signs anyone up

### Mobile Considerations
- Use a small bar at the bottom, or an inline form, instead of a full-screen overlay
- Keep the close button in reach when the keyboard is open
- Test on a real, small phone

### Imagery
- Product image or preview
- Real people only, with permission. No AI-made faces that could pass for staff or customers
- Small files, or none. Copy can work alone

---

## Copy Formulas

### Headlines
- Benefit-driven: "Get [result] in [timeframe]"
- Question: "Want [desired outcome]?"
- Direct: "Get new recipes every Friday"
- Social proof: "Join [X] readers" (only with the real, current number)

### Subheadlines
- Expand on the promise
- Set expectations ("One email a week. Unsubscribe anytime.")
- Promise only what you'll keep

### CTA Buttons
- Specific over generic: "Send Me the Guide" vs "Submit"
- Honest about the action: if the button joins a list, say so on or beside it

### Decline Options
- Neutral: "No thanks" or "Close"
- Never guilt people: "No, I don't want to save money"
- As easy to read and tap as the main button
- Don't use "Maybe later" as the only way to say no

---

## Frequency and Rules

### Frequency Capping
- One popup per visit at most, across the whole site
- Remember when someone closes it, and wait weeks before showing it again
- After a second no, stop

### Audience Targeting
- New vs. returning visitors (different needs)
- By traffic source (match the ad or link they came from)
- By page type
- Exclude subscribers, customers, and anyone who recently closed it

### Page Rules
- Keep popups out of checkout, booking, donation, sign-in, and cancellation flows
- Match offer to page context

---

## Compliance and Accessibility

### Consent and Privacy
- Say what people are signing up for, beside the button
- Leave opt-in boxes empty. Under GDPR, [pre-ticked boxes aren't consent](https://eur-lex.europa.eu/eli/reg/2016/679/oj) (recital 32)
- Don't make "join our list" a hidden condition of something else
- Link to the privacy policy
- Follow each channel's rules. Consent to email isn't consent to texts
- On a cookie notice, make rejecting as easy as accepting
- Rules vary, so check the rules where your customers are. See **emails** for sources on email

### Accessibility
For a modal dialog, follow the [W3C dialog pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/):
- Move focus into the dialog when it opens
- Keep Tab and Shift+Tab inside while it's open
- Close on Esc
- Return focus to where the person was

Also give it a name screen readers can announce, use enough contrast, don't rely on color alone, and respect reduced-motion settings. A banner or slide-in that isn't modal shouldn't take focus or trap it.

### Google Search
Google's [guidance on interstitials and dialogs](https://developers.google.com/search/docs/appearance/avoid-intrusive-interstitials) (checked 2026-12-29) says intrusive ones frustrate people and may hurt search performance. In short:
- Don't cover the whole page. Use a banner that takes up a small part of the screen
- Don't redirect people to a separate page for consent or input
- If the law requires an interstitial, such as an age gate, overlay it on the content instead of redirecting, and let Googlebot reach the content

---

## Measurement

### Key Metrics
- **Conversion rate**: Submissions divided by popup views
- **Close rate**: How many close it, and how quickly
- **Quality**: Whether sign-ups go on to click, buy, book, or donate
- **Side effects**: Orders, bounce rate, and pages per visit with and without the popup

### What to Track
- Popup views
- Submission attempts and successful submissions
- Closes, by any method
- Unsubscribes and complaints from popup sign-ups

### Judging Results
Compare with a group that sees no popup, not with an industry average. A popup can collect more emails and still lose sales. If complaints or quick exits go up, remove it.

---

## Output Format

### Popup Design
- **Type**: Email capture, lead magnet, etc.
- **Trigger**: When it appears
- **Targeting**: Who sees it
- **Frequency**: How often shown
- **Copy**: Headline, subhead, CTA, decline
- **Design notes**: Layout, imagery, mobile

### Multiple Popup Strategy
If recommending multiple popups:
- Popup 1: [Purpose, trigger, audience]
- Popup 2: [Purpose, trigger, audience]
- Conflict rules: How they don't overlap

### Test Hypotheses
Ideas to A/B test with expected outcomes

---

## Common Popup Strategies

Pick one to start. These are options, not a stack to run together.

| Business | Good first choice | Also consider |
|---|---|---|
| Online shop | First-order discount after some browsing | Click-triggered size guide or back-in-stock alert |
| Local business | Banner with holiday hours or booking link | Click-triggered quote form |
| Charity | Slim banner for a current appeal | Newsletter slide-in after a story |
| Creator or publisher | Newsletter slide-in after 50% scroll | Click-triggered content upgrade |
| B2B or software | Click-triggered demo form or lead magnet | Newsletter slide-in on the blog |

---

## Experiment Ideas

- **Popup or none:** hold back a group and compare sales, not just sign-ups
- **Format:** modal, slide-in, banner, or inline form
- **Trigger:** click, scroll depth, time, or page count
- **Offer:** discount, useful content, or early notice
- **Copy:** headline, length, and how clearly it says what they'll get
- **Form:** email only, or one extra field you'll use
- **Audience:** new or returning, and by page type
- **Frequency:** longer waits after someone closes it

Never test a harder-to-find close button, guilt-trip decline text, a fake timer, or offers that grow each time someone says no.

---

## Task-Specific Questions

1. What's the primary goal for this popup?
2. What's your current popup performance (if any)?
3. What traffic sources are you optimizing for?
4. What incentive can you offer?
5. Where are your visitors, and what consent rules apply?
6. Mobile vs. desktop traffic split?

---

## Related Skills

- **lead-magnets**: For planning lead magnets to promote via popups
- **cro**: For optimizing the form inside the popup and the page around it
- **emails**: For what happens after popup conversion
- **ab-testing**: For testing popup variations
