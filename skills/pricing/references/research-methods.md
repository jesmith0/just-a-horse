# Pricing Research Methods

Use real purchases first. Use surveys to narrow the range before a test. All figures in the examples are made up.

## Start Small

These work without a survey tool or many customers:

- **Quote log:** for each quote, note the price, the outcome, and the reason. Look for patterns after 20 or so.
- **Past behavior interviews:** ask what they used before, what it cost, and what made them switch. "What did you pay last time?" beats "What would you pay?"
- **Preorders or deposits:** take real money for something you will deliver, with a clear date and refund terms.
- **One price, then another:** run each long enough to cover a normal cycle. Note anything else that changed, such as season or advertising.
- **Different real packages:** offer two sizes and see which people choose.

Don't advertise a product or price that doesn't exist to measure clicks unless people learn right away that it isn't available.

## Van Westendorp Price Sensitivity Meter

The Van Westendorp survey identifies the acceptable price range for your product.

### The Four Questions

Ask each respondent:
1. "At what price would you consider [product] to be so expensive that you would not consider buying it?" (Too expensive)
2. "At what price would you consider [product] to be priced so low that you would question its quality?" (Too cheap)
3. "At what price would you consider [product] to be starting to get expensive, but you still might consider it?" (Expensive/high side)
4. "At what price would you consider [product] to be a bargain—a great buy for the money?" (Cheap/good value)

### How to Analyze

1. Validate responses in one currency, billing period, and product description. Flag missing, nonnumeric, or inconsistent threshold ordering (`too cheap ≤ cheap ≤ expensive ≤ too expensive`); document any exclusions instead of silently changing answers.
2. Plot candidate price on the x-axis and the share of respondents on the y-axis. The two cheap curves decrease as price rises; the two expensive curves increase. At each candidate price `p`, use:

   | Curve | Share to plot | Direction |
   |-------|---------------|-----------|
   | Too cheap | Respondents whose too-cheap threshold is at or above `p` | Decreasing |
   | Cheap / good value | Respondents whose cheap threshold is at or above `p` | Decreasing |
   | Expensive | Respondents whose expensive threshold is at or below `p` | Increasing |
   | Too expensive | Respondents whose too-expensive threshold is at or below `p` | Increasing |

   Use a consistent endpoint convention for ties and record it. Do not apply an increasing cumulative distribution to all four questions: it reverses the meaning of the cheap curves. [Sawtooth's example](https://sawtoothsoftware.com/resources/blog/posts/van-westendorp-pricing-sensitivity-meter) illustrates the too-cheap share falling as price increases.
3. Find the intersections:
   - **Point of Marginal Cheapness (PMC):** "Too cheap" crosses "Expensive"
   - **Point of Marginal Expensiveness (PME):** "Too expensive" crosses "Cheap"
   - **Optimal Price Point (OPP):** "Too cheap" crosses "Too expensive"
   - **Indifference Price Point (IDP):** "Expensive" crosses "Cheap"

**The acceptable price range:** PMC to PME
**Candidate prices to test:** OPP and IDP can inform a shortlist; they do not establish an economically optimal zone.

The four questions measure price perceptions, not purchase probabilities. Before forecasting demand, use additional purchase-intent research (such as the Newton-Miller-Smith extension, with its assumptions stated), a choice study or actual price tests. Compare revenue, margin and retention; a higher acceptable price does not guarantee unchanged demand. See [Sawtooth's explanation of the method and its limits](https://sawtoothsoftware.com/resources/blog/posts/van-westendorp-pricing-sensitivity-meter).

### Survey Tips
- Aim for a hundred or more relevant respondents per group as a rule of thumb. Smaller samples can still suggest a range, but report them as rough
- Segment by persona (different willingness to pay)
- Use realistic product descriptions
- Consider adding purchase intent questions
- Say who is asking and what the answers are for

### Sample Output

```
Price Sensitivity Analysis Results:
─────────────────────────────────
Point of Marginal Cheapness:  $29/mo
Optimal Price Point:          $49/mo
Indifference Price Point:     $59/mo
Point of Marginal Expensiveness: $79/mo

Candidate test prices: $49 and $59/mo
Current price: $39/mo
Price changes: +25.6% and +51.3%
Demand, conversion and churn impact: not measured by these four questions
Next step: validate purchase behavior and unit economics before rollout
```

---

## MaxDiff Analysis (Best-Worst Scaling)

MaxDiff identifies which features customers value most, informing packaging decisions.

### How It Works

1. List 8-15 features you could include
2. Show respondents sets of 4-5 features at a time
3. Ask: "Which is MOST important? Which is LEAST important?"
4. Repeat across multiple sets until all features compared
5. Statistical analysis produces importance scores

### Example Survey Question

```
Which feature is MOST important to you?
Which feature is LEAST important to you?

□ Unlimited projects
□ Custom branding
□ Priority support
□ API access
□ Advanced analytics
```

### Analyzing Results

Features are ranked by importance score. These are starting points, not rules:

| Importance | Starting point for packaging |
|---|---|
| Important to nearly everyone | Include in every option |
| Important to some groups | Use to separate options, or sell as an add-on |
| Low for everyone | Consider cutting |

MaxDiff ranks features against each other. It doesn't show what anyone would pay for them.

---

## Willingness to Pay Surveys

**Direct method (simple but biased):**
"How much would you pay for [product]?"

**Better: Gabor-Granger method:**
"Would you buy [product] at [$X]?" (Yes/No)
Vary the price across respondents to estimate stated demand. People tend to say yes more often than they buy, so confirm with real sales.

**More detailed: conjoint analysis:**
Show product bundles at different prices, ask respondents to choose, then estimate how much each feature and the price affect the choice. It needs careful design and a larger sample.

---

## Usage and Value

For memberships and software with enough customers to compare. Use data you have permission to use, in totals rather than by person where possible.

### 1. Instrument usage data
Track how customers use your product:
- Feature usage frequency
- Volume metrics (users, records, API calls)
- Outcome metrics (revenue generated, time saved)

### 2. Compare with outcomes
- Which usage patterns predict retention?
- Which usage patterns predict expansion?
- Which customers pay the most, and why?

### 3. Identify value thresholds
- At what usage level do customers "get it"?
- At what usage level do they expand?
- At what usage level should price increase?

### Example

```
Customers who stayed 12 months: median 15 active users, 4 integrations
Customers who left:             median 3 active users, 0 integrations

Reading: wider team use goes with staying. It may be a cause, or bigger
         teams may simply be more likely to stay.
Next:    test an option with more seats included. Charging for every seat
         could discourage the very use that goes with staying.
```
