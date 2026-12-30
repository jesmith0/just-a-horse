# Payback Period Budgeting

The check before every channel decision: **can I afford this channel?** Payback period says how long your cash is tied up before a customer has paid back what it cost to get them.

## If the product is free

With no revenue per user, payback is undefined. Don't invent a lifetime value to make the numbers work.

- If the product earns money indirectly (ads, affiliate links, donations), use the **measured** gross profit per user in place of ARPU below.
- If it earns nothing yet, set a fixed budget you can afford to lose, choose one meaningful action (a return visit, a completed core action, an email signup), and compare channels on cost per action. Call it a spend on growth or learning, not a return.

## Why not LTV:CAC alone

A "healthy" 3:1 ratio can sit on top of a channel that runs you out of cash:

1. **It hides timing.** The ratio never asks when the money comes back. Free trials, long B2B sales, and 60-day invoices can put months between the ad spend and the first payment.
2. **It smooths churn.** Lifetime value usually assumes churn is even. If many customers leave early, the average hides it.
3. **It blends plans.** A $9 plan and a $99 plan averaged together describe neither.

## The calculation

**Gross-margin payback (months) = CAC ÷ (monthly ARPU × gross margin)**, with gross margin as a fraction. Leaving out gross margin assumes serving customers costs nothing.

This simple version assumes steady monthly gross profit with no churn or collection delay. **A 3–12 month target is a planning reference.** Choose yours from your cash runway, margins, and cohort recovery.

### Worked example: same CAC, different payback

Say a channel costs **$30 to acquire a customer**, and gross margin is 80%:

| Plan | Monthly price | Payback = 30 ÷ (price × 0.80) | Read |
|------|---------------|----------------------|---------|
| Basic | $3 | **12.5 months** | Too slow for most small budgets, before counting churn |
| Standard | $9 | **4.2 months** | Workable if most customers stay past month 4 |
| Family | $19 | **2.0 months** | Room to scale, once the payments are confirmed |

Compute it **per plan or per cohort**, never on a blend.

For a one-time purchase, the check is simpler: gross profit on the first order should cover CAC. If it doesn't, you're relying on repeat purchases, so measure them before spending on that basis.

## Cohort recovery: account for churn

A single year-end retention percentage can't tell you when a cohort pays back. Find the first month where cumulative gross profit per original acquired customer covers CAC:

```
Cumulative recovery through month n = sum(ARPU_t × gross_margin_t × retained_fraction_t)
```

If you have measured revenue per original customer, use that instead and don't multiply by retention again. Include collection delay when assessing cash. If the cohort hasn't recovered CAC yet, report that instead of inventing a payback date.

Example: CAC $300, ARPU $99, 80% gross margin. Two cohorts both retain 70% at month 12:
- **Early loss:** 70% retained in every month → $55.44 monthly gross profit per original customer; recovery first crosses $300 in **month 6**.
- **Late loss:** 100% retained in months 1–11, 70% at month 12 → $79.20 for the first eleven months; recovery crosses $300 in **month 4**.

Same year-end retention, different recovery.

## Using it as the channel gate

1. Compute CAC for the channel, all in: spend, creative, and fees, divided by new customers.
2. Compute gross-margin payback and check the measured cohort recovery, including when revenue is collected.
3. Compare recovery with your runway and chosen target. Don't scale on a revenue-only ratio.
4. Run it again monthly. CAC often rises as you scale.

Break-even CPA and CPC (in the skill's Scaling section) tell you the *most* you can pay. Payback tells you *how long your cash is tied up*. You need both.
