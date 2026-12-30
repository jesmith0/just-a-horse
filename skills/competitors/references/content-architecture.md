# Keeping Comparison Pages Consistent

How to store claims, connect pages, and keep them current. For one or two pages, a single table of claims is enough.

## The claims file

Research notes and judgments live in the competitor's profile (see the **competitor-profiling** skill). The claims file holds only what you're willing to publish, one row per claim:

```yaml
competitor: Example Rival
last_checked: 2026-03-14
checked_by: Sam

claims:
  - claim: "Starter plan is $12 per user per month, billed yearly"
    source: https://example.com/pricing
    checked: 2026-03-14
    status: current
    used_on: [/compare/us-vs-example-rival, /alternatives/example-rival]

  - claim: "Offline use is not listed on their features page"
    source: https://example.com/features
    checked: 2026-03-14
    status: not-observed
    used_on: [/compare/us-vs-example-rival]

better_choice_when:
  - "You need phone support on weekends"
```

Keep the same file for your own product, with its limits. Your own prices go out of date too.

If the site can pull from data files, build tables from this one. If not, `used_on` tells you which pages to fix by hand.

## Review schedule

| When | What |
|------|------|
| Before publishing | Every claim |
| Every quarter | Prices, plan names, and anything marked not-observed |
| When someone reports a change | That claim, everywhere it's used |
| Every year | The whole page, including whether it should still exist |

Prices for holidays, sales, or seasons need their own end date. If nobody can keep a page current, remove the details that go stale or take the page down.

## Index page

With more than a few comparisons, add one page that lists them, such as `/compare`:

1. Who you are, and that you made these
2. How you compare: criteria, sources, and how often you check
3. The list, each with one line on who should pick which
4. The date each was last checked
5. How to report a mistake

Example entries, for a made-up accounting app:

```markdown
- **Us vs. Example Rival**: they suit larger finance teams; we suit freelancers. Checked March 2026.
- **Spreadsheets vs. accounting software**: when a spreadsheet is still enough. Checked January 2026.
```

## Linking

- Link the index from the footer or a "Compare" menu item, so people can find it.
- Link from each comparison back to the index and to related ones.
- Link from product pages where the comparison answers a question people have there.
- Don't fill the footer with every competitor's name. A few that customers really ask about are enough.
