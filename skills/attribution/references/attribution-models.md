# Attribution Models, Worked

One sale scored six ways, to show how much the answer depends on the rule.

## The Journey

A kitchen fitter wins a $12,000 job after five visible touches over 38 days:

| | Day | Touch |
|---|---|---|
| 1 | 0 | Clicks a social ad |
| 2 | 5 | Finds a guide on the fitter's site through search |
| 3 | 12 | Clicks a retargeting ad |
| 4 | 30 | Searches the company name and clicks |
| 5 | 38 | Types the address in and requests a quote |

What the data doesn't show: on day 20 a neighbor said the fitter did a great job on their kitchen.

## The Scores

| Touch | First | Last | Last non-direct | Linear | Time decay | Position-based |
|---|---:|---:|---:|---:|---:|---:|
| 1 Social ad | $12,000 | $0 | $0 | $2,400 | $175 | $4,800 |
| 2 Search guide | $0 | $0 | $0 | $2,400 | $288 | $800 |
| 3 Retargeting ad | $0 | $0 | $0 | $2,400 | $575 | $800 |
| 4 Name search | $0 | $0 | $12,000 | $2,400 | $3,417 | $800 |
| 5 Direct | $0 | $12,000 | $0 | $2,400 | $7,545 | $4,800 |

*Time decay here halves the credit for every 7 days before the sale. Position-based gives 40% to the first, 40% to the last, and splits 20% between the rest.*

## Reading It

- **First touch** says the social ad did it all. **Last touch** says "we don't know" did it all.
- **Last non-direct** credits the name search. But people search a name they've already heard.
- **Linear** is fair to everyone, so it doesn't help you choose what to cut.
- **Time decay** behaves almost like last touch on a long sale.
- **Position-based** covers what started and ended the journey, using a split someone made up.
- **None of them** mentions the neighbor, who may have mattered most.

So show first and last touch side by side, add what the customer said, and treat the gap as the finding.

## Data-Driven Models

These compare the paths of people who converted with those of people who didn't, and give more credit to touches that seem to raise the odds.

- They need volume. Google sets no minimum but [suggests at least 200 conversions and 2,000 ad interactions](https://support.google.com/google-ads/answer/6394265) in 30 days. With less, credit is shared less precisely.
- They only weigh what was tracked.
- They find patterns, not causes. Someone about to buy may see more of your ads because they're about to buy.
- You can't easily explain why a channel got its share. Don't rest a big decision on it alone.

## Choosing

| Situation | Use |
|---|---|
| Quick purchases, few touches | Last non-direct, plus asking customers |
| Long sales with a clear start and finish | First and last touch side by side |
| High volume, mostly online | Data-driven for everyday tuning, checked with a test now and then |
| Mostly offline or word of mouth | Skip models. Ask people, and test |

To score your own journeys you need each touch's channel and date in order, not only the first. Collect that only with the consent your tracking needs.
