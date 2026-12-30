# Content Patterns

Reusable ways to lay out common kinds of answers. Use one when it suits the reader. They're ordinary clear writing, not a requirement: Google says there's no need to break content into pieces for AI.

## Contents
- [Answer Patterns](#answer-patterns) (definition, steps, comparison, pros and cons, FAQ, list)
- [Evidence Patterns](#evidence-patterns) (statistic, quote, claim, self-contained answer)
- [Fact-Family Matrix](#fact-family-matrix)
- [Evidence by Topic](#evidence-by-topic)

## Answer Patterns

### Definition Block

Use for "What is [X]?" queries.

```markdown
## What is [Term]?

[Term] is [concise 1-sentence definition]. [Expanded 1-2 sentence explanation with key characteristics]. [Brief context on why it matters or how it's used].
```

**Example:**
```markdown
## What is Answer Engine Optimization?

Answer Engine Optimization (AEO) is the practice of structuring content so AI-powered systems can easily extract and present it as direct answers to user queries. It builds on traditional SEO, which focuses on ranking in search results.
```

### Step-by-Step Block

Use for "How to [X]" queries.

```markdown
## How to [Action/Goal]

[1-sentence overview of the process]

1. **[Step Name]**: [Clear action description in 1-2 sentences]
2. **[Step Name]**: [Clear action description in 1-2 sentences]
3. **[Step Name]**: [Clear action description in 1-2 sentences]
4. **[Step Name]**: [Clear action description in 1-2 sentences]
5. **[Step Name]**: [Clear action description in 1-2 sentences]

[Optional: Brief note on expected outcome or time estimate]
```

**Example:**
```markdown
## How to Optimize Content for Featured Snippets

A featured snippet is a short answer shown above the normal results. A clear, direct answer gives a page a better chance of one.

1. **Find the opportunities**: Search for questions your site already ranks for on page one, and note which ones show a snippet.
2. **Match the format**: Check whether the current snippet is a paragraph, list, or table, and use the same format if it suits the content.
3. **Answer the question directly**: Give a short, complete answer right after the question heading.
4. **Add supporting context**: Expand with examples and evidence in the following paragraphs.
```

### Comparison Table Block

Use for "[X] vs [Y]" queries.

```markdown
## [Option A] vs [Option B]: [Brief Descriptor]

| Feature | [Option A] | [Option B] |
|---------|------------|------------|
| [Criteria 1] | [Value/Description] | [Value/Description] |
| [Criteria 2] | [Value/Description] | [Value/Description] |
| [Criteria 3] | [Value/Description] | [Value/Description] |
| [Criteria 4] | [Value/Description] | [Value/Description] |
| Best For | [Use case] | [Use case] |

**Bottom line**: [1-2 sentence recommendation based on different needs]
```

### Pros and Cons Block

Use for evaluation queries: "Is [X] worth it?", "Should I [X]?"

```markdown
## Advantages and Disadvantages of [Topic]

[1-sentence overview of the evaluation context]

### Pros

- **[Benefit category]**: [Specific explanation]
- **[Benefit category]**: [Specific explanation]
- **[Benefit category]**: [Specific explanation]

### Cons

- **[Drawback category]**: [Specific explanation]
- **[Drawback category]**: [Specific explanation]
- **[Drawback category]**: [Specific explanation]

**Verdict**: [1-2 sentence balanced conclusion with recommendation]
```

### FAQ Block

Use for topic pages with multiple common questions.

```markdown
## Frequently Asked Questions

### [Question phrased exactly as users search]?

[Direct answer in first sentence]. [Supporting context in 2-3 additional sentences].

### [Question phrased exactly as users search]?

[Direct answer in first sentence]. [Supporting context in 2-3 additional sentences].

### [Question phrased exactly as users search]?

[Direct answer in first sentence]. [Supporting context in 2-3 additional sentences].
```

**Tips for FAQ questions:**
- Use natural question phrasing ("How do I..." not "How does one...")
- Include question words: what, how, why, when, where, who, which
- Match "People Also Ask" queries from search results
- Keep answers short, and link to a fuller page where one exists
- Only include questions people really ask

### Listicle Block

Use for "Best [X]", "Top [X]", "[Number] ways to [X]" queries.

**If your own product is on the list,** say so, and see the risk of self-ranked lists in [citations-vs-recommendations.md](citations-vs-recommendations.md#the-self-promotional-list-risk).

```markdown
## [Number] Best [Items] for [Goal/Purpose]

[1-2 sentence intro establishing context and selection criteria]

### 1. [Item Name]

[Why it's included in 2-3 sentences with specific benefits]

### 2. [Item Name]

[Why it's included in 2-3 sentences with specific benefits]

### 3. [Item Name]

[Why it's included in 2-3 sentences with specific benefits]
```

---

## Evidence Patterns

Fill these with real, linked, dated sources. Never invent a number, a quote, or a source to complete the pattern.

### Statistic

```markdown
[Claim]. [Source, linked] found that [specific number] [of what, when, and in what sample]. [Why it matters here].
```

If the number is yours, say how you collected it, the sample size, and the dates.

### Expert Quote

```markdown
"[Exact words]," says [Name], [role] at [organization] ([source link, or when and how they told you]). [One sentence of context].
```

### Claim with Evidence

```markdown
[Specific claim]. [Source] [reports/found/states] that [supporting evidence]. [What that means for the reader].
```

### Self-Contained Answer

A statement that still makes sense when quoted alone. Name the subject instead of writing "it" or "this."

```markdown
**[Question]**: [Complete answer in 1-3 sentences, with the specifics that make it useful.]
```

---

## Fact-Family Matrix

Engines may rewrite a prompt into several background searches before answering, and those can be plain fact lookups even when the prompt asked for advice. Exact queries vary between runs, so plan around the stable **fact families** underneath them.

1. **Pick a group of related prompts**, and note who would ask them.
2. **List the background searches.** Use observed ones where you have them (see [prompt-portfolio.md](prompt-portfolio.md#see-the-background-searches)). Otherwise infer them, and mark every inferred row as a guess.
3. **Break the job into fact families:** definitions, factual sub-questions, comparison criteria, constraints (price, device, location, date), and the evidence that settles them.
4. **Fill the matrix**, one row per fact family:

| Fact family | Observed or inferred | What the person needs | Current best source | Our owning page | Gap |
|---|---|---|---|---|---|
| Cost | Observed | Whether it's free, and the limits | A 2025 review with old prices | /pricing | Limits not stated in text |
| Security certification (business buyers) | Inferred | Type and date | None | /security | Page says "enterprise-grade," with no certification named |
| Method | Inferred | How the score is worked out | None | /about | Page says "our algorithm," no explanation |

5. **Give each fact one owning page.** Improve or consolidate an existing page before creating a new one, and create one only when a real information gap exists. One strong page can answer several fact families. Never build a page per background search.
6. **Retest** across repeated runs and engines, and judge by whether the fact gets answered from your page.

---

## Evidence by Topic

**Technology**
- Version numbers and dates
- Links to official documentation
- Working code examples where relevant

**Health**
- Peer-reviewed studies, with their limitations
- Review by a named, qualified person, with the review date

**Money**
- Numbers with timeframes and sources
- Regulators and official bodies over blogs
- A note that it's general information, not advice

**Legal**
- The specific law and jurisdiction
- When to consult a professional

**Entertainment and culture**
- Dates, credits, and other facts from a primary or reference source
- Opinion labeled as opinion, and whose it is
- Sample size and date next to any audience score
