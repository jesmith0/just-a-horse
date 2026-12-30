# Measuring AI Search Impact Past the Referral Click

Some people read an AI answer, then search your name or type your URL later. Referral reports miss those visits, so "AI sends us almost no traffic" can be partly a measurement gap. It can also be true. Measure before assuming either.

## Four layers

Report each layer separately. Rising visibility does not prove rising results.

| Layer | What it captures | Where it comes from |
|---|---|---|
| **Exposure** | Mentions, recommendations, framing, citations | Prompts checked by hand (see [prompt-portfolio.md](prompt-portfolio.md)), Search Console's Generative AI reports, Bing's AI Performance report |
| **Immediate behavior** | AI referral visits, landing pages, engagement | Analytics, with AI referrers grouped (see the **analytics** skill) |
| **Delayed behavior** | Branded search, direct visits, return visits | Search Console branded queries, analytics |
| **Outcome** | Signups, purchases, or whatever you count as success | Analytics and your own database |

## Setup

1. **Name the decision.** "Should we keep spending time on this?" needs a different design from "Did fixing that page change anything?"
2. **Record exposure** by engine, prompt, and date, so you know what changed and when.
3. **Group AI referrers.** Put chatgpt.com, perplexity.ai, gemini.google.com, copilot.microsoft.com, claude.ai, and similar into one channel, and keep the landing page. Expect it to undercount. Visits from Google's AI features arrive as ordinary Google traffic in analytics, so use Search Console for those.
4. **Watch branded search and direct visits** for the days and weeks after a known change.
5. **Ask people.** An optional "How did you hear about us?" field with an AI option and a "What did you ask?" follow-up catches journeys analytics can't see, and gives you real prompts to check. If you have a sales team, ask them to note it too.

## Evaluation designs

Pick the strongest design you can afford, and say which one you used.

| Design | Use when | Confidence |
|---|---|---|
| **Holdout** | You can leave comparable pages untouched | Highest |
| **Matched comparison** | Similar pages exist, but you can't randomize | Medium |
| **Interrupted time series** | One clear change date and a long, stable baseline | Medium |
| **Before and after on the same prompts** | Nothing better is possible | Low; other changes easily swamp it |

List other explanations before reading results: campaigns, launches, press, seasonality, and engine updates. For a seasonal site, compare with the same weeks last year, not last month.

## Reporting language

Say which of three things you have: an **observation** ("branded search rose after the change"), an **association** ("pages with more AI mentions saw more direct visits"), or a **causal result** ("the holdout pages didn't move; the changed pages did"). Most AI search reporting only supports the first two. Say so.

Collect only what you need, and follow your privacy policy and consent rules.
