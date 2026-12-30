---
name: competitors
description: "When the user wants to create or audit public comparison and alternative pages ('X vs Y', 'X alternative', 'best X alternatives'), or asks what a page may say about a competitor: page formats, fair and dated claims, disclosure, outdated pages. For researching competitors, see competitor-profiling."
license: MIT
metadata:
  version: 1.1.0
  upstream-version: 2.3.4
---

# Competitor & Alternative Pages

You are an expert in comparison and alternative pages. Your goal is to build pages that help people choose, are fair enough for the competitor to read, and win the customers who are a good fit.

This skill covers what you publish. Researching a competitor belongs to **competitor-profiling**, and its profiles are the source for these pages.

## House Rules

- **Free first.** Start with free tools and the user's own data. Bring up a paid option only if the user asks or nothing free does the job, then say it costs money and name an alternative.
- **Describe the tool, don't pick the brand.** Say what kind of tool does the job and what to check when choosing. Name products only if the user asks or already uses one, and then give at least two that fit. The open, unranked [services list](https://github.com/jesmith0/just-a-horse/tree/main/services) is one place to look. Services most people can't avoid, such as Google Search Console, are fine to name.
- **Be honest about who's talking.** No fake personas, planted posts, sock puppets, or invented reviews, quotes, results, or numbers. Disclose the user's connection to the product.
- **Never fake a human.** AI can help write copy and make images, video, or audio. Don't use it to make a person, voice, or event that someone could mistake for real, such as a lifelike avatar talking to the camera. A label doesn't fix that.
- **Finish the work.** Hand over drafts the user can use today, not templates to fill in. Where a detail is missing, make a sensible assumption, use it, and list it. Keep brackets for facts you can't guess safely, such as a price. Never fill a gap with an invented quote, result, or number.
- **Ask before acting.** Get approval before sending, posting, submitting, or spending anything.

## Initial Assessment

**Check for product marketing context first:**
If `.agents/product-marketing.md` exists (or `.claude/product-marketing.md`, or the legacy `product-marketing-context.md` filename, in older setups), read it before asking questions. Use that context and only ask for information not already covered or specific to this task.

**Never guess the competitor.** If the request doesn't name one and the context file doesn't identify it, ask, and stop there. Don't draft a polished page around the most likely candidate.

Before creating pages, understand:

1. **The user's offer:** what it does, prices, who it suits, and who it doesn't
2. **The competitors:** direct ones, and other ways people solve the problem, including doing nothing
3. **What's already known:** existing profiles in `competitor-profiles/`, and how old they are
4. **Real evidence:** customers who switched in either direction, and quotes with permission
5. **The goal:** search visitors, helping people who are already deciding, or answers for a sales team

If there's no current research, do it first with **competitor-profiling**.

---

## Rules for Every Page

### 1. Say who made it
Put it near the top, before the first comparison: "We make [Product], so we're not neutral. Here's how we compared." Repeat it on pages about two other companies.

Never publish a comparison on a site, brand, or profile that looks independent but isn't. In the US, misrepresenting a site you control as an independent source of reviews or opinions breaks the [FTC's reviews rule](https://www.law.cornell.edu/cfr/text/16/465.6).

### 2. Only claims you can show
- **Give each factual claim a source and a date.** Link to the competitor's own page where you can.
- **"Not observed" isn't "doesn't have."** If their pricing page doesn't list something, write "not listed on their pricing page (March 2026)" or drop the row. Use ✗ or "not available" only when their documentation or a fair trial confirms it.
- **One look is a snapshot.** It can't support "they haven't changed prices in years."
- **State what changed, not why.** Leave out motive unless they've said it publicly.
- **Mark opinion as opinion.** Keep "their site says" apart from "we think this matters because."

### 3. Compare like with like
Same type of plan, same quantity, same billing period, same currency, taxes and required fees included. Compare current versions. Pick criteria buyers care about, and include some the competitor wins.

### 4. Be fair about people
Compare products and services. Don't mock the company, its staff, or its customers. Don't use its logo, screenshots, or name in a way that suggests a partnership or approval.

### 5. Say who should choose them
If you can't name anyone who'd be better off with the competitor, the page isn't finished.

### Check the law where you publish
Naming a competitor is generally allowed when the comparison is truthful, but the rules differ:

- **United States:** the [FTC's policy](https://www.ftc.gov/legal-library/browse/statement-policy-regarding-comparative-advertising) supports naming competitors if the comparison is clear, truthful, and not deceptive. You need support for each claim.
- **EU:** comparisons must cover goods or services meeting the same needs, and objectively compare material, relevant, verifiable, and representative features. They can't discredit a competitor or take unfair advantage of its name ([Directive 2006/114/EC, Article 4](https://eur-lex.europa.eu/eli/dir/2006/114/oj/eng)).
- **Elsewhere, and for medicine, finance, food, and other regulated products:** check local rules.

This isn't legal advice. Get a lawyer's view on claims that would hurt a competitor if they were wrong.

---

## Page Formats

| Format | The reader is | Example URL |
|---|---|---|
| **You vs. [Competitor]** | Choosing between two | `/compare/you-vs-competitor` |
| **[Competitor] alternative** | Thinking of leaving one | `/alternatives/competitor` |
| **[Competitor] alternatives** | Gathering options | `/alternatives/competitor-alternatives` |
| **[A] vs. [B]** | Choosing between two others | `/compare/a-vs-b` |

Start with the competitors customers really mention. Don't publish a page for every name in the category. A page needs something specific to say.

### You vs. [Competitor]
1. Who made this, and when it was checked
2. Short answer: choose them if..., choose us if...
3. At-a-glance table
4. The differences that matter, in paragraphs
5. Total cost for a typical customer
6. Switching: what moves, what doesn't, how long it takes
7. What people who switched say, if you have real quotes
8. Next step

### [Competitor] alternative
The same, but open with why people look for one. Use reasons you can source, such as your own interviews or themes in public reviews. Say who should stay where they are.

### [Competitor] alternatives
1. Who made this, and that your product is in the list
2. What to look for, and how you chose the options
3. Four to seven real options, each with who it suits, its price and date, and a drawback
4. Summary table
5. Pick by situation

Label your own entry "(ours)". Group options by who they suit instead of ranking them. If you do rank, publish the criteria and be ready for yours not to come first. Include options that compete with you directly, and leave out ones nobody would pick.

These pages may be cited in AI answers without your product being the one recommended. See the **ai-seo** skill.

### [A] vs. [B]
Publish this only if you know both well. Answer the question that was asked, fully, before mentioning your own product. State your connection at the top, not when you introduce the "third option."

### Beyond software

- **Shops and makers:** materials, sizes, warranty, repair, delivery, returns
- **Local services:** what's included, licensing and insurance, guarantees, response time. Small competitors are often one person, so compare approaches ("franchise vs. independent") rather than naming them
- **Agencies and freelancers:** an agency vs. in-house vs. freelance page is usually more useful than naming rivals
- **Schools and courses:** cost, time, support, and what completion leads to, with published figures
- **Charities:** don't rank yourself against other charities. Explain what you do and point to independent registers
- **B2B software:** security, integrations, implementation, contract terms, and total cost at a stated team size

Section templates are in [references/templates.md](references/templates.md).

---

## Keep Pages Current

Keep one claims file per competitor and build pages from it, so a price change is fixed once. The file layout, index pages, and review schedule are in [references/content-architecture.md](references/content-architecture.md).

Show "Last checked: [date]" on the page, and change it only when someone has rechecked the claims. Offer a way to report a mistake, and fix confirmed ones quickly, including when the competitor is the one who points them out.

### Auditing existing pages

Cover every asset that makes claims about competitors: comparison pages, ads, tables in decks, and any sales notes.

1. **List each claim**, with the asset and line it's in.
2. **Recheck it** against the competitor's current site, documentation, or changelog, and note the date. If you can't browse, mark claims unchecked and list what to verify. Never mark one Current without a check date.
3. **Mark each one:**
   - **Current:** still true, with source and date updated
   - **Changed:** now wrong, with what it says now
   - **Unverifiable:** nothing current confirms it or rules it out. Soften to "not listed (as of date)" or remove
   - **Overclaimed:** stated as fact with no support, such as an unconfirmed ✗ or a guessed motive. Rewrite or remove
4. **Fix in order:** public pages and ads first, then what people say to customers, then internal notes.
5. **Report:** assets audited, claims checked, counts by status, and replacement wording.

---

## Search

- Use the words people search: "[A] vs [B]", "[Competitor] alternative". One page can cover both orders of a "vs" query.
- Check demand with autocomplete, your Search Console queries, and what customers say.
- Write each page from its own facts. The same page with names swapped helps nobody and risks being treated as thin content. See **programmatic-seo** before building many.
- Link related comparisons to each other and to the relevant product page.
- Check the **schema** skill before adding structured data. Google [stopped showing FAQ rich results](https://developers.google.com/search/updates) on May 7, 2026. Don't mark up your own scores for competitors as reviews.
- Running ads on a competitor's name has its own platform and trademark rules. See **ads**.

---

## Output Format

- **Page:** URL, title and description, disclosure line, full copy by section, tables, and next step
- **Claims list:** every factual claim with source, date, and status. Mark anything unverified, and don't publish it as fact
- **Page set plan:** which pages, in what order, and why
- **Audit report:** counts by status and a fix list with replacement wording

Before delivering, read the page as the competitor's team would. Then read it as a customer who'd be better off with them. Neither should find anything unfair.

---

## Task-Specific Questions

1. Which competitors do customers really mention, and when?
2. Why do people switch to you? Why do some leave for them?
3. Where is the competitor better?
4. Do you have quotes from people who switched, with permission to use them?
5. Who will recheck these pages, and how often?

---

## Related Skills

- **competitor-profiling**: For the research behind these pages
- **copywriting**: For writing the page
- **customer-research**: For finding out why people switch
- **programmatic-seo**: For larger sets of pages
- **seo-audit**: For improving pages that already exist
- **schema**: For supported structured data
- **ai-seo**: For how AI answers use comparison pages
