# Answer Accuracy: Auditing What AI Says About You

Visibility counts whether you appear. Accuracy checks what the answer says once you do. A product can show up in every answer and still be described with last year's pricing, a missing feature, or a limitation it fixed months ago.

## When to run it

- An assistant states a wrong price, limit, feature, or compatibility claim
- People repeat something false that "ChatGPT said", including prospects on sales calls
- After a rename, pricing change, or retired feature
- A few times a year for anything where a wrong answer could cost someone money or safety

## The claim ledger

Capture answers first, then log one row per claim. Note anything the answer volunteered that nobody asked for, since that's an easy place for errors to hide.

| Field | What goes in it |
|---|---|
| Engine and date | Which assistant, whether search was on, country, capture date |
| Prompt | Exact wording |
| Claim | The sentence as the assistant wrote it |
| Verdict | One of the seven below |
| Evidence | The current source that confirms or contradicts it |
| Likely source | The page the claim probably came from: yours, a profile, an article, a forum thread, or unknown |
| Severity | Critical, high, medium, or low |

A question about pricing that comes back with an unprompted "but it has no mobile app" is two claims.

### Seven verdicts

1. **Accurate and current**
2. **Accurate but incomplete**: true, but missing the fact that matters (the free plan exists, but the answer omits its limits)
3. **Ambiguous**: could be read as true or false
4. **Stale**: was true, isn't now
5. **False**
6. **Subjective framing**: an opinion stated as fact ("hard to set up")
7. **Unverifiable**: no current source either way

Check facts about your product against your own current material, and claims about the outside world against reliable independent sources. Your preferred marketing wording is not evidence.

### Severity

| Level | Examples |
|---|---|
| **Critical** | Safety, legal, price, or availability errors that could cause a bad purchase or real harm |
| **High** | Invented limitations, false comparisons, stale facts in your most important prompts |
| **Medium** | Incomplete or slanted framing that could change a decision |
| **Low** | Tone and wording that don't change the decision |

Weigh exposure too: a medium error in every run of your top prompt outranks a high error in one obscure prompt.

## Fix the source first

1. **Trace it.** Check which sources the engine cited, search the claim's wording, and look for the page where the wrong fact lives.
2. **Fix your own sources.** State the correct fact plainly on the page that should own it. Remove or redirect the outdated page. Update structured data that carries the same fact. If your own pages disagree, settle that first with [fact-consistency.md](fact-consistency.md).
3. **Fix your profiles.** App stores, directories, review sites, partner listings, and social profiles often hold the stale version.
4. **Ask third parties for factual corrections only.** Send the publisher the correct fact and a source. Don't ask them to remove legitimate criticism.
5. **Use the assistant's feedback button** to report a wrong answer. It's free, but don't count on it.
6. **Retest** the same prompts after 4–8 weeks. Report movement over time; one clean run proves nothing.

Never promise that a source fix will change the answer. Engines update on their own schedules.

**Off limits:** fabricated corrections, editing Wikipedia about yourself, planted forum posts, and pressuring publishers to pull fair criticism.

## Report

1. How many claims were accurate, the worst error, and where it came from
2. The claim ledger
3. Fixes to your own pages, each with the exact fact and the page that should state it
4. Third-party correction requests, for approval
5. The retest date
6. What you couldn't determine

For the wrong *story* rather than a wrong fact, see the positioning section of [citations-vs-recommendations.md](citations-vs-recommendations.md#consistent-profiles-and-positioning).
