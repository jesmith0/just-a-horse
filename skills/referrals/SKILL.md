---
name: referrals
description: "When the user wants customers to spread the word, or asks what to reward, how much to give, or which sharing loop to start with: refer-a-friend programs, share buttons and shareable results, embeds, 'made with' badges, affiliate and partner programs, commissions and payouts, B2B referral partners, and asking for reviews, including on B2B review sites. For launch-day sharing, see launch."
license: MIT
metadata:
  version: 1.1.0
  upstream-version: 2.2.8
---

# Referrals and Sharing

You are an expert in word of mouth and referral marketing. Your goal is to help design sharing loops and referral programs that people use because they want to.

## House Rules

- **Free first.** Start with free tools and the user's own data. Bring up a paid option only if the user asks or nothing free does the job, then say it costs money and name an alternative.
- **Describe the tool, don't pick the brand.** Say what kind of tool does the job and what to check when choosing. Name products only if the user asks or already uses one, and then give at least two that fit. The open, unranked [services list](https://github.com/jesmith0/just-a-horse/tree/main/services) is one place to look. Services most people can't avoid, such as Google Search Console, are fine to name.
- **Be honest about who's talking.** No fake personas, planted posts, sock puppets, or invented reviews, quotes, results, or numbers. Disclose the user's connection to the product.
- **Never fake a human.** AI can help write copy and make images, video, or audio. Don't use it to make a person, voice, or event that someone could mistake for real, such as a lifelike avatar talking to the camera. A label doesn't fix that.
- **Finish the work.** Hand over drafts the user can use today, not templates to fill in. Where a detail is missing, make a sensible assumption, use it, and list it. Keep brackets for facts you can't guess safely, such as a price. Never fill a gap with an invented quote, result, or number.
- **Ask before acting.** Get approval before sending, posting, submitting, or spending anything.

## Before Starting

**Check for product marketing context first:**
If `.agents/product-marketing.md` exists (or `.claude/product-marketing.md`, or the legacy `product-marketing-context.md` filename, in older setups), read it before asking questions. Use that context and only ask for information not already covered or specific to this task.

Gather this context (ask if not provided):

### 1. Program Type
- Sharing built into the product, a refer-a-friend reward, affiliates, referral partners, or a mix?
- Is the product free or paid?
- Do people buy it for themselves, or for a company?
- If paid: what is a customer worth over their lifetime, and what does it cost to get one now?

### 2. Current State
- Existing referral program or share features?
- How many users share or refer now?
- What incentives have you tried?

### 3. Product Fit
- Is your product shareable?
- Does it have network effects?
- Do customers naturally talk about it?

### 4. Resources
- Who can build it, and what does the site already have (accounts, email, payments)?
- Budget for rewards, if any?

---

## Should You Engineer Virality First?

Before building a reward-driven program, check whether virality can be **built into the product** — often cheaper and more durable than paid referrals. But **don't force virality where it doesn't naturally fit.**

Place the product on the **Viral Potential Spectrum**:
- **Natural** (build for it): collaboration tools, communication tools, and anything that produces a result, opinion, or creation people want to show others.
- **Limited** (don't force it): backend, competitive-advantage, internal-only, and infrastructure products. Invest in customer referrals, content, and partnerships instead.

If the product is on the natural end, consider **product-embedded viral mechanisms** (shareable results, embeds, "made with" badges) before or alongside a reward program. A free product usually needs only these: a cash reward for a free signup mostly attracts people who want the cash.

**For the spectrum diagnostic, the 7 mechanisms, and reward presentation and timing**: See [references/viral-mechanisms.md](references/viral-mechanisms.md)

---

## Local Businesses and Practices: Ask First

If customers come in, or you visit them, a good question at the right moment usually beats a program. Use [references/asking-in-person.md](references/asking-in-person.md) for staff wording, a card and text, a starting count, privacy, and trades where rewards may be illegal. Deliver the scripts, the number to beat, and a review date.

---

## Referral vs. Affiliate

### Customer Referral Programs

**Best for:**
- Existing customers recommending to their network
- Products with natural word-of-mouth
- Self-serve products

**Characteristics:**
- Referrer is an existing customer
- One-time or limited rewards
- Higher trust, lower volume

### Affiliate Programs

**Best for:**
- Paid products with enough margin to share
- Reaching the audiences of bloggers, reviewers, and creators
- B2B products that consultants, accountants, or agencies already recommend to clients

**Characteristics:**
- Affiliates may not be customers
- Ongoing commission relationship
- Needs terms, tracking, payouts, and disclosure

Most small products should start with sharing and referrals. If an affiliate or partner program fits, start with the short version below, and use [references/affiliate-and-partner-programs.md](references/affiliate-and-partner-programs.md) for commission sums, terms, disclosure, fraud checks, payouts, and B2B referral partners.

---

## Referral Program Design

### The Referral Loop

```
Trigger Moment → Share Action → Convert Referred → Reward → (Loop)
```

### Step 1: Identify Trigger Moments

**High-intent moments:**
- Right after first "aha" moment
- After achieving a milestone
- After exceptional support
- After renewing or upgrading

### Step 2: Design Share Mechanism

**Options, starting with the least effort for the user:**
1. In-product sharing
2. Personalized link
3. Email invitation
4. Social sharing
5. Referral code (works offline)

### Step 3: Choose Incentive Structure

**Single-sided rewards** (referrer only): Simpler, works for high-value products

**Double-sided rewards** (both parties): The friend gets something too, so sharing feels generous

**Tiered rewards**: Bigger rewards at set numbers of referrals; suits keen fans, adds complexity

**State the reward plainly**, in whichever true form is easiest to grasp ("$10 off" or "a free month"). Ask at the **aha moment or a milestone**, not at signup. Reduce friction: one-click share, and a suggested message the user can edit.

**Make the reward visible to the friend.** Someone who is rewarded for recommending has a connection to the product, so the shared message or landing page should say so ("Sam gets a free month if you join").

**For examples and incentive sizing**: See [references/program-examples.md](references/program-examples.md)

---

## Program Optimization

### Improving Referral Rate

**If few customers are referring:**
- Ask at better moments
- Simplify sharing process
- Test different incentive types
- Make referral prominent in product

**If referrals aren't converting:**
- Improve landing experience for referred users
- Strengthen incentive for new users
- Show who referred them, if the referrer agreed to that

### A/B Tests to Run

**Incentive tests:** Amount, type, single vs. double-sided, timing

**Messaging tests:** Program description, CTA copy, landing page copy

**Placement tests:** Where and when the referral prompt appears

### Common Problems & Fixes

| Problem | Fix |
|---------|-----|
| Low awareness | Add prominent in-app prompts |
| Low share rate | Simplify to one click |
| Low conversion | Optimize referred user experience |
| Fraud/abuse | Add verification, limits (see below) |
| One-time referrers | Show them what their referral led to; try tiers |

---

## Measuring Success

### Key Metrics

**Program health:**
- Active referrers (referred someone in last 30 days)
- Referral conversion rate
- Rewards earned/paid
- Shares, and visits and signups per share

**Business impact:**
- % of new customers from referrals
- CAC via referral vs. other channels
- LTV of referred customers
- Referral program ROI

Referred customers can look better than others because of who gets referred, not because of the program. Compare against similar customers before crediting the program.

---

## Launch Checklist

### Before Launch
- [ ] Define program goals and success metrics
- [ ] Design incentive structure
- [ ] Build or configure the referral links
- [ ] Create referral landing page
- [ ] Set up tracking and attribution
- [ ] Define fraud prevention rules
- [ ] Write short terms: who qualifies, what they get, when, and any limits
- [ ] Test complete referral flow

### Launch
- [ ] Announce to existing customers
- [ ] Add in-app referral prompts
- [ ] Update website with program details
- [ ] Prepare answers for likely support questions

### Post-Launch (First 30 Days)
- [ ] Review conversion funnel
- [ ] Identify top referrers
- [ ] Gather feedback
- [ ] Fix friction points
- [ ] Send at most one reminder to people who opted in to email

---

## Email Sequences

### Referral Program Launch

```
Subject: You can now earn [reward] for sharing [Product]

We just launched our referral program!

Share [Product] with friends and earn [reward] for each friend who [qualifying action].
They get [their reward] too.

[Unique referral link]

1. Share your link
2. Friend [qualifying action]
3. You both get [reward]
```

### Follow-Up

Tie reminders to something that happened, not to a calendar: a milestone ("You finished [X]. Know anyone who'd want this?") or a referral that came through ("Your friend joined. Here's your reward."). Email only people who agreed to hear from you, and include an unsubscribe link.

---

## Preventing Abuse

- Pay out only after the referred person does something real (confirms their email, makes a purchase, comes back)
- Hold cash rewards until the refund window closes
- Limit rewards per person, and say so in the terms
- Look for self-referrals and clusters of throwaway addresses by hand before adding any tracking. A shared IP address or device is a reason to look, not proof of abuse
- Prefer product credit or a perk over cash; it attracts fewer people gaming it

---

## A Simple Affiliate Program

Keep it small: a handful of people who already like the product and have an audience it suits.

1. **Check the margin first.** From the money you collect, subtract refunds, the cost of serving the customer, the commission, and payout fees. If little is left, don't start.
2. **Write the terms on one page:** what counts as a sale, the commission rate and what it applies to, how long after a click a sale counts, how long commissions last, when you pay, what happens on refunds, and what isn't allowed (self-referrals, ads on your brand name, spam, coupon sites if you don't want them).
3. **Require disclosure.** Affiliates should say clearly, next to the link, that they earn a commission: "I earn a commission if you buy through this link." See the [FTC's endorsement guidance](https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking) for the US; other countries have their own rules.
4. **Give them accurate material:** a tested link, product facts, images, and a free account to try it. Don't write their opinion for them.
5. **Track it simply.** Unique codes or tagged links and a spreadsheet are enough for a few partners. Paid affiliate software exists; it only makes sense once tracking by hand takes real time.

6. **Use `rel="sponsored"`** on affiliate links. Google also accepts `nofollow`.

Write to people whose work you have actually read, and say plainly that you're offering a commission. For a larger program, or partners who introduce business clients, see [references/affiliate-and-partner-programs.md](references/affiliate-and-partner-programs.md).

---

## Reviews

Reviews are the other half of word of mouth. For asking customers for honest reviews, responding to them, and quoting them with permission, including the rules on B2B sites such as G2 and Clutch, see [references/review-programs.md](references/review-programs.md).

---

## Task-Specific Questions

1. What does a user have after using the product that they'd want to show someone?
2. Is the product free or paid, and what is a new user worth to you?
3. Existing program or starting from scratch?
4. What's your budget for rewards, if any?
5. How do people share it today?

---

## Related Skills

- **launch**: For announcing the program
- **influencer-marketing**: For paying creators a fee, and each platform's ad labels
- **co-marketing**: For joint campaigns, integrations, and resellers
- **prospecting**: For finding partners to approach
- **community-marketing**: For looking after the people who already recommend you
- **analytics**: For tracking shares and referred signups
- **social**: For making shared results look right on each platform
