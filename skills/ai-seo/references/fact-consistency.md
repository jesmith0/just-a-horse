# Fact Consistency: Do Your Own Sources Agree?

[Answer accuracy](answer-accuracy.md) starts from what an assistant said and traces it back. This check starts from your side. When two of your own pages state a fact differently, an assistant can quote either one. Fix those conflicts first and many "false" and "stale" answers lose their source.

## When to run it

- Before the first answer-accuracy audit
- After a pricing change, rename, or retired feature
- When people quote a price or limit you don't recognize

## 1. Pick the facts

Start with the 5–15 facts people most need to get right:

| Family | Examples |
|---|---|
| What it is | Name, one-line description, category, who runs it |
| Price | Free or paid, price per plan, billing period, currency |
| Free tier and trial | Limits, trial length, whether a card is needed |
| Availability | Countries, languages, devices, whether an account is required |
| Your numbers | Counts you publish ("over 10,000 entries"), with the date |
| Integrations | The full list, and which are native, partner-built, or through a connector |
| Security and compliance | Certifications with type and date, sign-in options and which plan has them, where data is stored |
| Method | How ratings, scores, or recommendations are produced |
| Terms | Cancellation, refunds, returns, what you do with data |

## 2. List every place that states them

- **Site pages**: homepage, about, pricing, FAQ, help, integrations, security, terms, privacy, landing pages
- **Old content**: posts and announcements that mention a price, count, or limit
- **Machine-readable copies**: page titles and descriptions, JSON-LD (see **schema**), `llms.txt`, feeds, API docs
- **Profiles**: app stores, directories, review sites, partner and marketplace listings, social bios, press kit
- **Sales material**: decks, proposals, and security questionnaire answers
- **Any chat or support bot you run**

Search your own domain for each fact's keywords (`site:yourdomain.com "free trial"`), since the stale copy is usually on a page nobody thinks about.

## 3. Quote, don't paraphrase

Record the exact sentence, the URL, and the date you read it. A paraphrase hides the difference: "from $5" and "$5 a month, billed yearly" summarize to the same thing and mean different prices.

Read the served HTML text, not only the rendered page. A price that exists only in an image or a script is a finding in itself (see [agent-readiness.md](agent-readiness.md)). If a page should state a fact and doesn't, record "not stated."

## 4. Compare and classify

| Type | What it looks like |
|---|---|
| **Conflict** | Two values for one fact: a 14-day trial on the pricing page, 30 days in the FAQ |
| **Stale** | An old value left behind: a retired plan name in a help article |
| **Scope drift** | Same number, different condition: monthly vs. yearly billing |
| **Omission** | A list that drops items: the homepage names five supported devices, the help page four |
| **Absolute vs. qualified** | The landing page says "cancel anytime," the terms require notice |
| **Unsupported** | A claim nothing backs up |
| **Machine vs. human** | The JSON-LD or `llms.txt` price differs from the visible price |

## 5. Name one source of truth

Marketing copy is a copy of a fact, not its source. For each fact, write down where the real value lives (billing settings, the database, the terms) and keep the result as a short list:

| Fact | Value | Source of truth | Pages that state it | Status |
|---|---|---|---|---|
| Trial length | 14 days, no card | Billing settings | pricing, FAQ, help | FAQ says 30 days: fix |

## 6. Fix in order

1. **Confirm the source of truth.**
2. **The pages people and crawlers hit most.**
3. **Machine-readable copies.**
4. **Old content**: update the fact with a date, or redirect the page if it has no other job.
5. **Any bot you run**: re-sync it, then ask it the same questions several times, in the words people use.
6. **Profiles and directories.**

Get the owner's sign-off before changing price or legal wording. Don't fix a conflict by deleting the fact everywhere. A missing fact gets filled from someone else's page, often an older one.

## Report

1. The facts checked, the pages read, and the date
2. Mismatches by type, each with both quotes and URLs
3. The fact list with a source of truth for each
4. The fix list in order, with the exact replacement sentence for each page
5. What couldn't be checked
