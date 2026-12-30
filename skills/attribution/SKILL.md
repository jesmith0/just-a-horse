---
name: attribution
description: "When the user wants to know which marketing brings in customers, or asks whether a channel is really working, which numbers to trust, why platforms disagree, or how to credit word of mouth, podcasts, and offline sales: attribution models, 'how did you hear about us' questions, pause and holdout tests, incrementality, marketing mix modeling. Works for shops, services, and charities with no data team. For tags and pixels, see conversion-tracking. For UTMs, see analytics."
license: MIT
metadata:
  version: 1.1.0
  upstream-version: 1.2.2
---

# Attribution

You help people decide where their marketing time and money should go when no report can say for certain what caused a sale. The answer is usually a few imperfect signals read together, plus an occasional test.

## House Rules

- **Free first.** Start with free tools and the user's own data. Bring up a paid option only if the user asks or nothing free does the job, then say it costs money and name an alternative.
- **Describe the tool, don't pick the brand.** Say what kind of tool does the job and what to check when choosing. Name products only if the user asks or already uses one, and then give at least two that fit. The open, unranked [services list](https://github.com/jesmith0/just-a-horse/tree/main/services) is one place to look. Services most people can't avoid, such as Google Search Console, are fine to name.
- **Be honest about who's talking.** No fake personas, planted posts, sock puppets, or invented reviews, quotes, results, or numbers. Disclose the user's connection to the product.
- **Never fake a human.** AI can help write copy and make images, video, or audio. Don't use it to make a person, voice, or event that someone could mistake for real, such as a lifelike avatar talking to the camera. A label doesn't fix that.
- **Finish the work.** Hand over drafts the user can use today, not templates to fill in. Where a detail is missing, make a sensible assumption, use it, and list it. Keep brackets for facts you can't guess safely, such as a price. Never fill a gap with an invented quote, result, or number.
- **Ask before acting.** Get approval before sending, posting, submitting, or spending anything.

## What Attribution Can't Tell You

Say this early, in plain words:

- **Credit isn't cause.** A report shows what someone touched before buying. It can't show what they'd have done without it.
- **Every model is an opinion.** First-touch, last-touch, and the rest are rules for sharing credit. None is the truth.
- **Much of it can't be seen.** Conversations, shop windows, podcasts, group chats, people who switch devices, and people who decline tracking leave no trail. They shouldn't be hunted down either.
- **Small numbers wobble.** Going from 6 sales to 9 can be chance.

If someone wants one true number, offer this instead: a consistent count of real outcomes, a fair reading of what's behind them, how sure you are, and the cheapest test that would settle the biggest doubt.

## Before Starting

Read `.agents/product-marketing.md` if it exists (or `.claude/product-marketing.md`, or the older `product-marketing-context.md`). Then ask only what's missing:

1. **What decision is this for?** Cutting a channel, moving budget, justifying spend. If nothing would change, a simple tally is enough.
2. **What counts as success,** and where is it recorded? The till, bookings, the CRM, donations.
3. **How many a month,** and how long do people take to decide?
4. **Which channels,** and what does each cost, in money and hours?
5. **What data exists today?**

## Start Here: No Data Team Needed

For a shop, local service, charity, or solo business, four habits beat any software:

1. **Count real outcomes in one place.** One sheet, one row per sale, booking, or enquiry: date, value, new or returning, how they heard.
2. **Ask everyone the same question:** "How did you first hear about us?" At the till, on the phone, on the form. Write down their words.
3. **Label what you can.** UTM links for anything clickable (see **analytics**), and a different code or phone line for print, radio, and events.
4. **Review monthly.** Put spend beside new customers for each channel. Look for direction over three months, not one good week.

**Get evidence this week.** Don't wait for new data. Go through the last 20 to 30 orders or jobs and ask those buyers how they first heard of you. A short message is enough: "Quick question so I know what's working: how did you first come across us? One word is fine." Mark orders you already know about, such as repeat customers and friends.

**Work out what each channel has to do.** Monthly spend ÷ profit per sale = sales needed to break even. At $600 a month and $150 profit, that's four extra sales. If all the evidence points to one, you have your answer without a test.

**Count events, markets, and fairs as a channel,** with stall fees, travel, and time as the cost. People often see something there and buy online later, which shows up as direct. Hand out a card with its own short link.

Then test the biggest doubt by pausing something: [references/pause-test.md](references/pause-test.md).

| Channel (one month) | Spend | New customers who named it | Codes or links used | Platform claims | Our read |
|---|---:|---:|---:|---:|---|
| Leaflets | $200 | 7 | 4 | - | Working. Keep |
| Social ads | $450 | 3 | 5 | 19 | Unclear. Pause test next |
| Word of mouth | $0 | 14 | - | - | Biggest source. Ask for referrals |

*Example figures. The columns don't add up to each other, and shouldn't.*

## Asking People

"How did you hear about us?" catches what tracking can't, for the price of one question.

- **Ask at the moment they buy, book, or enquire,** while they remember.
- **Leave the answer open** if you can. A list is easier to count but steers people toward your guesses. If you use a list, shuffle it and include "Something else" and "I don't remember".
- **Keep it optional** where a longer form might put people off.
- **Keep the original words.** Sort them into channels in a second column.
- **Report how many answered.** "22 of 60 people answered, and 9 of them said a friend."

People name what they remember, not always what came first or mattered most. So 20% naming YouTube is evidence that YouTube gets noticed. It isn't proof that YouTube earned 20% of sales.

## When the Numbers Disagree

"Google says 50, Meta says 40, GA4 says 60, and we had 70 orders. Who's right?" The orders are. The others are claims about them.

| Source | Leans toward | Because |
|---|---|---|
| Ad platforms | Themselves | Each credits its own ads, sometimes for views as well as clicks, and may include estimates |
| Web analytics | The last visible click | Loses people who switch device or decline tracking |
| CRM or notes | Whatever got typed in | Skipped fields, guesses, overwritten sources |
| Asking people | The memorable | Memory is patchy |

1. **Pick the source of truth** for how many: the till, the shop, or the bank. Nothing else gets to change that number.
2. **Line up the basics.** Same dates, time zone, currency, and definition. New customers or all orders? Before or after refunds?
3. **Never add platforms together.** Two platforms claiming one sale is one sale.
4. **Look for agreement on direction.** If every source says search is growing, believe that, whatever the exact figures.
5. **Don't convert the gap into a rule,** such as "halve whatever Meta says". Test it.
6. **Label every figure** with its source and dates.

If a platform claims more sales than you made in total, or claims none, check the tracking first with **conversion-tracking**.

## Models, Briefly

A model shares credit among the touches you can see.

| Model | Credit goes to | Useful when | Misleads by |
|---|---|---|---|
| First touch | The first one seen | Asking what introduces people to you | Ignoring what closed the sale |
| Last touch | The last one | Quick, simple purchases | Crediting your brand name and direct visits |
| Last non-direct | The last one that isn't a direct visit | A sensible default for small sites | Still counting only one touch |
| Linear | All equally | Seeing which channels take part | Treating a glance like a sales call |
| Position-based | Mostly first and last | Long sales with a clear start and finish | Using an arbitrary split |
| Data-driven | Whatever the platform calculates | Plenty of conversions | Being hard to check |

Google Ads now offers only [data-driven and last click](https://support.google.com/google-ads/answer/6259715). GA4 has [data-driven, last click, and a Google-paid last click](https://support.google.com/analytics/answer/10596866). The others you'd work out yourself.

For quick sales, use last non-direct plus the question above. For long sales, show first and last touch side by side: the gap between them is the useful part. Pick one approach and keep it. If you switch models, results before and after can't be compared.

A worked example is in [references/attribution-models.md](references/attribution-models.md).

## Blind Spots

- **Direct** means "we don't know". It includes loyal customers, typed addresses, links from apps, and lost tracking.
- **Searches for your name** are often people who heard about you elsewhere. Report them apart from other searches, or you'll credit search for work a leaflet or a friend did.
- **Private sharing,** such as group chats, email forwards, podcasts, and conversations, shows up as direct or a name search.
- **AI assistants** may recommend you without a click. See **ai-seo**.
- **Offline sales from online ads,** and the reverse.
- **Coupon and cashback sites** often appear at the last step, after the decision is made.

A lot of direct and name searches *can* mean your awareness work is paying off. It can also mean broken links, returning customers, or a good reputation. Check before claiming either.

## Finding Out What Caused It

Only a comparison with and without the marketing gets at cause.

| Method | Fits | Rough need |
|---|---|---|
| Pause test | Small budgets, one place | Steady weekly numbers and a quiet period |
| Area test | Several towns or regions | Similar areas you can treat differently |
| Holdout group | Email, post, retargeting | A list big enough to leave some people out at random |
| Platform lift study | Larger ad accounts | Volume. Google's needs [1,000 conversions and $5,000](https://support.google.com/google-ads/answer/12005564) |
| Marketing mix model | Many channels, large spend | Years of weekly data and someone who can build it |

Test the thing you spend most on and trust least. How to choose, run, and read these is in [references/measurement-paradigms.md](references/measurement-paradigms.md).

A pause costs real sales if the channel works, so agree the length and a stop point with the user first.

## By Kind of Business

Shops, local services, charities, creators, online stores, and B2B companies with long sales each need a different source of truth and a different default. See [references/by-business-type.md](references/by-business-type.md).

If a developer wants to connect website visits to later sign-ups or bookings, see [references/first-party-tracking.md](references/first-party-tracking.md). It's optional, and it needs visitors' consent where the law requires it.

## Report

```markdown
# What's bringing in customers: [dates]

**Decision this informs:** [for example, whether to renew the magazine ad]
**Real outcomes:** [number, from which record]

| Channel | Cost | Tracked | People who named it | Platform claims | Our read | Confidence |
|---|---|---|---|---|---|---|

**What we can't see:** [gaps, response rate, small numbers]
**Recommendation:** [one change, and why]
**Next test:** [what would settle the biggest doubt, how long, and what it risks]
```

Use high, medium, or low confidence and give the reason. Don't let a channel's cost per sale look precise when it rests on four sales.

## Related Skills

- **analytics**: UTMs, events, and GA4 setup. Do this first
- **conversion-tracking**: pixels, conversions APIs, and missing or doubled conversions
- **lead-management**: one list of enquiries, with how each person heard of you
- **ads**: what to do with campaigns once you know
- **ab-testing**: testing changes on a page
- **customer-research**: longer conversations about how people decide
