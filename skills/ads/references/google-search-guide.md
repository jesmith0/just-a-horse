# Google Search Ads Guide

For planning, setting up, and reviewing Search campaigns. Google's rules and limits below were checked on its help pages in December 2026 and are linked. Everything else is judgement or arithmetic, and the examples are made up.

Draft every change and get the user's approval before it goes into a live account. Before drawing conclusions from the numbers, read [reading-google-ads-data.md](reading-google-ads-data.md).

## Which Searches to Pay For

Work out the most a click can be worth, then compare it with what a click costs.

```
break-even click = gross profit per sale × share of enquiries that buy × share of clicks that enquire
```

A heating company in Denver, using its own booking records and guesses it will replace later:

| Search | Profit per job | Enquiries that book | Clicks that enquire | Break-even click | Likely click cost | Decision |
|---|---:|---:|---:|---:|---:|---|
| furnace repair denver | $180 | 1 in 3 | 8% | $4.80 | $3.50 | Buy first |
| new furnace cost | $900 | 1 in 10 | 3% | $2.70 | $4.00 | Wait until the page or price improves |
| furnace making noise | $180 | 1 in 3 | 1% | $0.60 | $1.20 | Answer it with a free article |

Fund the searches with the most room between break-even and cost before adding more. They're usually searches for exactly what you sell, where you sell it.

Keyword Planner is free with a Google Ads account and shows [average monthly searches and a low and high range of past bids](https://support.google.com/google-ads/answer/3022575). Treat both as estimates.

For a free product, choose one action that shows real use, such as a finished first project, and set the most you'll pay for it. Eligible charities can apply for [Google Ad Grants](https://www.google.com/grants/), up to $10,000 a month in Search text ads.

## Your Own Brand Name

People who type your name were already looking for you, so a cheap brand conversion doesn't show that the ad caused it. It can still be worth paying if competitors show above you or your own listing isn't first.

Test it:

1. Search your name in a private window and note what appears without your ad.
2. Link Search Console and open the [paid and organic report](https://support.google.com/google-ads/answer/3097241). It has no organic data from before the link, so do this early.
3. With approval, pause brand ads in some regions, or alternate paused and running weeks. Avoid sales and launches.
4. Compare **total** brand clicks and sales, paid plus free.

A bike shop pays $0.60 a click. With ads on it gets 300 paid and 500 free brand clicks. In a matching period with ads off it gets 740 free clicks. The $180 bought 60 extra clicks, so each cost $3, not $0.60. At a 5% order rate that's about $60 per extra order, while the account reports $12.

One comparison can differ by chance, so repeat it.

## When Nobody Searches

Search ads answer demand that exists. If people don't know a product like yours is possible, there's little to buy. Check volume for the problem, the category, and the older way of solving it. If all three are tiny, a small exact match campaign can catch what's there. Spend the rest where people discover things.

## Campaigns and Ad Groups

**Make a new campaign only when something has to differ:** budget, location, bid target, or goal. Brand and non-brand should be separate. Google also recommends [combining campaigns where possible](https://support.google.com/google-ads/answer/10970825) so bidding has more conversions to learn from.

**Make a new ad group when the ad or page should change.** Google's advice is [one narrow theme per ad group](https://support.google.com/google-ads/answer/6372655). A music school might have one campaign with ad groups for piano, guitar, and adult beginners. Each has its own page. If one headline can't honestly answer every keyword in a group, split it.

## Match Types

What Google [documents today](https://support.google.com/google-ads/answer/7478529):

| Type | Written | Can show on |
|---|---|---|
| Exact | `[piano lessons]` | Searches with the same meaning or intent |
| Phrase | `"piano lessons"` | Searches that include the meaning, which can be implied |
| Broad | `piano lessons` | Related searches, even without the keyword's direct meaning. This is the default |

- **Exact isn't word for word.** [Close variants](https://support.google.com/google-ads/answer/9342105) can include plurals, misspellings, reordered words, implied words, synonyms, and the same intent. You can't opt out.
- **Broad needs good conversion data.** Google calls Smart Bidding [critical with broad match](https://support.google.com/google-ads/answer/12159290). If you count weak actions, broad match will find more of them.
- **A cautious start** is exact and phrase on the searches you chose above. Test broad later, against the current setup.

**AI Max** is a set of options inside a Search campaign, and [new Search campaigns have it on by default](https://support.google.com/google-ads/answer/15909989). It can:

- match searches using broad match and [your ads and pages, without a keyword](https://support.google.com/google-ads/answer/15910187)
- write extra ad text
- send people to a different page on your site, in which case pinned headlines may not be used

Each part can be turned off. If the user must approve all wording or has pages that shouldn't get ad traffic, turn off text customization and final URL expansion. An [AI Max experiment](https://support.google.com/google-ads/answer/10682377) splits the campaign 50/50. The API's defaults [are different](https://developers.google.com/google-ads/api/docs/campaigns/ai-max-for-search-campaigns/getting-started), so read the saved settings back.

## Settings to Check on a New Campaign

| Setting | What Google does | Suggested start |
|---|---|---|
| Search partners | [Included by default](https://support.google.com/google-ads/answer/1722047) | Off for a small first test, then test alone |
| Display Network | If included, shows ads [on websites and apps too](https://support.google.com/google-ads/answer/7193800). How it shares budget changes in February 2027 | Off |
| Location option | Default is [presence or interest](https://support.google.com/google-ads/answer/1722038), so people elsewhere who showed interest can see ads | "Presence" for a plumber. Keep the default for a hotel, whose guests are elsewhere |
| Auto-applied recommendations | Can [add keywords and change bid strategies or targets](https://support.google.com/google-ads/answer/10279006) if turned on. Set for the whole account | Off, and review suggestions by hand |
| Daily budget | A day can cost [twice the amount](https://support.google.com/google-ads/answer/2375423). A month can't exceed 30.4 times it | Set it from the monthly limit ÷ 30.4 |

Location targeting isn't perfectly accurate, so state the service area in the ad.

## Negative Keywords

Negatives [work differently from normal keywords](https://support.google.com/google-ads/answer/2453972). They cover misspellings, but not plurals, synonyms, or other close variants. With the negative *piano lessons*:

| Search | Broad negative | Phrase negative | Exact negative |
|---|---|---|---|
| piano lessons | Blocked | Blocked | Blocked |
| piano lessons online | Blocked | Blocked | Can show |
| lessons for piano | Blocked | Can show | Can show |
| piano lesson | Can show | Can show | Can show |
| piano teacher | Can show | Can show | Can show |

- Broad needs every word, in any order. Phrase needs the words in order. Exact needs only those words.
- Add singular and plural versions yourself.
- In a search of more than 16 words, a negative that appears after the 16th won't block it.
- Limits are [10,000 per campaign](https://support.google.com/google-ads/answer/6372658), 20 shared lists of 5,000, and [1,000 for the whole account](https://support.google.com/google-ads/answer/11396330).

Before adding one, look for good searches it would block. A furniture shop that blocks "free" also blocks "free delivery sofa".

## Reviewing Search Terms

1. Open the search terms report and turn on the Keyword column to see what matched.
2. Compare its clicks with the campaign's total. Google [leaves out searches with too little activity](https://support.google.com/google-ads/answer/2472708).
3. Sort by cost and label each term: right buyer, wrong buyer, or not sure.
4. **Right buyer:** consider adding it as a keyword if it needs its own ad or page.
5. **Wrong buyer:** draft a negative in the narrowest type that works.
6. **Not sure:** leave it until there's enough data. If a term really converts at your target cost, there's still about a 14% chance of no conversions after you spend twice the target, and 5% after three times.

If many bad terms come from one keyword, tighten that keyword first.

## Choosing a Bid Strategy

| Your situation | Reasonable choice |
|---|---|
| Tracking isn't trusted yet | Fix it first. Meanwhile, use [Maximize clicks with a bid limit](https://support.google.com/google-ads/answer/6268626) on a small budget |
| Tracking works, few conversions | Maximize conversions with a budget you can afford to spend in full, or Target CPA if you know your limit |
| Steady conversions of similar value | Target CPA, set near your recent actual cost and moved in small steps |
| Orders or leads worth different amounts | Target ROAS, once values are being sent |

What Google says:

- Maximize conversions [tries to spend the whole budget](https://support.google.com/google-ads/answer/7381968).
- Target CPA [can start with no conversion history](https://support.google.com/google-ads/answer/6268632). Judge it over a period with at least 30 conversions.
- Target ROAS on Search needs [at least 15 conversions in the past 30 days](https://support.google.com/google-ads/answer/6268637).
- "Learning" status [lasts at most 7 days](https://support.google.com/google-ads/answer/10970825), and ads run normally. Budget, target, and ad changes don't trigger it. Results can take one or two conversion cycles to settle, a cycle being the usual time from click to conversion. After that, judge two more cycles or two weeks, whichever is longer.

A company selling commercial ovens with four sales a quarter can't wait for 30 sales. It can count an earlier step that predicts them, such as a qualified quote request.

## Count the Right Conversion

Bidding looks for more of whatever you count. [Primary actions](https://support.google.com/google-ads/answer/11461796) are used for bidding when their goal is. Secondary ones are normally only reported.

- Make the sale, booking, or qualified lead primary. Keep page views and button clicks secondary.
- Count [one per click](https://support.google.com/google-ads/answer/3438531) for leads and every one for sales. The default for website actions is "every", so check lead forms.
- Test it yourself, then compare a week of conversions with your own orders or inbox.

Setup is in **conversion-tracking**.

## Quality Score and Landing Pages

Quality Score is a 1 to 10 diagnostic for a keyword. Google says it [isn't an input in the auction](https://support.google.com/google-ads/answer/6167118) and shouldn't be a target. Use its three parts to find the problem:

- **Expected clickthrough rate is low:** make the offer clearer or more specific.
- **Ad relevance is low:** split the ad group or rewrite the ad.
- **Landing page experience is low:** show what was searched for, repeat the ad's promise, and fix speed and mobile problems.

Keep a keyword that brings profitable customers, even with a middling score.

## When to Add Performance Max

[Performance Max](https://support.google.com/google-ads/answer/10724817) runs one campaign across Search, YouTube, Display, Discover, Gmail, and Maps. Consider it when:

- the primary conversion is a real sale or a qualified lead
- your best Search campaigns aren't short of budget
- you have good images, and video if possible, that you have the right to use

Add [brand exclusions](https://support.google.com/google-ads/answer/13721847) so searches for your name don't flatter the results. Negatives work there too, but [only on Search and Shopping](https://support.google.com/google-ads/answer/15726455). A Search keyword gets priority when it's an [exact match keyword identical to the search](https://support.google.com/google-ads/answer/7478529) and is able to run, so keep your best searches as exact match. Check the generated text and images for accuracy.

Use a Performance Max experiment to see what it adds. Google advises [at least 4 to 6 weeks](https://support.google.com/google-ads/answer/13826584).

## A Short Regular Review

**Weekly:** spend against plan, conversions against your own records, new search terms, disapproved ads, and changes nobody expected.

**Monthly:** cost per real customer for brand and non-brand separately, location and network reports, the settings table above, and one test to start or finish.

If nothing needs changing, say so. The full routine is in [operating-check.md](operating-check.md).
