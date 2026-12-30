# AI Answers and Business Buyers

For companies that sell to other companies: software, services, manufacturing, wholesale. The rest of this skill still applies. This covers what changes when the person asking is building a shortlist for work.

## Contents
- [How buyers use assistants](#how-buyers-use-assistants)
- [Prompts to check](#prompts-to-check)
- [Pages that answer buying questions](#pages-that-answer-buying-questions)
- [Segment and industry pages](#segment-and-industry-pages)
- [Facts across other people's sites](#facts-across-other-peoples-sites)
- [LinkedIn](#linkedin)
- [When you change market](#when-you-change-market)
- [Checklist](#checklist)

## How buyers use assistants

Typical jobs are finding suppliers, cutting a list by a hard requirement, comparing the finalists, and checking what a salesperson said. Different people ask different things: a user asks about daily work, IT about access and data, finance about total cost, procurement about terms.

Buyers check what they're told. In a Forrester survey [reported in December 2026](https://www.forrester.com/blogs/state-of-business-buying-ai-shapes-the-journey-but-trust-drives-decisions/), 99% of buyers who used AI took steps to validate its findings, and 48% of those who went to a provider's website to do so were checking pricing. So the page behind the answer matters as much as the answer.

## Prompts to check

Start with what buyers say. Ask new customers "Did you use an AI assistant? What did you ask it?", and look through sales notes and security questionnaires. Then cover each kind:

| Kind | Example |
|---|---|
| Shortlist | "Payroll software for a 60-person company with staff in two countries" |
| Requirement | "Which contract manufacturers hold ISO 13485 and take small runs?" |
| Integration | "Does [you] sync with [accounting system] both ways?" |
| Security | "Does [you] support single sign-on, and on which plan?" |
| Cost | "What would [you] cost for 40 users for a year?" |
| Comparison | "[You] vs [competitor] for a finance team" |
| Doubt | "What do customers complain about with [you]?" |

Add the requirement that decides most of your sales to the prompt, because a broad "best [category]" question often returns only well-known names. Check whether yours does. Run prompts as described in [prompt-portfolio.md](prompt-portfolio.md), including a multi-turn conversation that ends in a choice. Record which requirement gets you dropped.

## Pages that answer buying questions

Put each of these at its own public address, as text in the HTML, with the date it was last checked. A PDF or a form can sit beside the page, not replace it.

| Page | State plainly |
|---|---|
| **Product or service** | What it does, who it suits, who it doesn't, company sizes and countries served |
| **Pricing** | Plans, unit, billing period, minimums, what's extra. If you quote, a starting price or range and what moves it (see **pricing**) |
| **Security and privacy** | Certifications with type, scope, and date; data location; sign-in options and which plan has them; subprocessors; how to get the full report |
| **Integrations** | One entry per system: what syncs, which direction, how often, who built it, which plan |
| **Implementation** | Typical timeline and what shortens or lengthens it, who does the work, how existing data moves in and out |
| **Comparison** | Fair, dated, with your connection stated (see **competitors**) |
| **Documentation** | Limits, requirements, and setup, readable without an account |
| **Terms** | Contract length, notice, support hours, service levels |
| **Customer stories** | Industry, size, starting point, and result, with the customer's permission |

Be exact. "Enterprise-grade security" answers nothing. "SOC 2 Type II, report dated March 2026, available under NDA" does. Say "planned" for anything not yet live, and never claim a certification you're still working toward.

Keep confidential material private: the full audit report, penetration test results, and customer contracts. A public summary that says what exists and how to ask for it is enough.

If a question comes up in sales and no public page answers it, an assistant has to use someone else's page or guess. That's a good way to choose the next page to write.

## Segment and industry pages

A page for each industry or company size you really serve can answer a narrower question than the homepage. Give each its own workflow, rules, integrations, and customer proof. Start with the two or three that bring most of your business. Pages that only swap the industry name are what Google's scaled-content policy targets (see **programmatic-seo**).

## Facts across other people's sites

Assistants also read what others publish about you. List every profile you have: software review sites, app marketplaces, partner directories, trade association member lists, company databases, LinkedIn, and certification registers.

1. **Use the same facts as your site:** name, category, who it's for, starting price, integrations, certifications, head office.
2. **Fill in the free profiles** that buyers in your field use. Paid placement isn't needed for a correct entry.
3. **Ask partners to fix old descriptions.** An integration partner's page may still list a retired product.
4. **Read the reviews.** They describe who you suit in customers' words. Ask all customers for honest ones, within each site's rules (see **directory-submissions**).
5. **Correct wrong statements with a source.** If a drawback is true, fix it or explain it. For example, if people say setup is slow, publish real timelines.

[fact-consistency.md](fact-consistency.md) has the full method. Look at which of these sites get cited for your own prompts before spending time on more of them.

## LinkedIn

LinkedIn may help, but test it on your prompts before planning around it.

**What's documented.** Its [robots.txt](https://www.linkedin.com/robots.txt), checked 2026-12-29, lets Googlebot, Bingbot, `OAI-SearchBot`, and `Claude-SearchBot` crawl much of the public site. It blocks `ChatGPT-User`, `Claude-User`, `PerplexityBot`, and `Perplexity-User`. So a post can appear in an assistant's search index while the same assistant may be unable to open the link when a user pastes it.

**What's less certain.** Studies by companies that sell AI visibility tracking report LinkedIn among the sites cited for professional questions. They disagree on which engines and which kinds of page, and the figures moved a lot during 2026. Treat them as a reason to test, not a forecast.

If your prompts do cite it:
- Keep the company page complete and in step with your About page
- Have named people post what they know from the work: a worked example, a number with its source, a mistake and the fix
- Publish on your own site first, then post an adapted version or a summary with a link
- Check that a post is public by opening it in a logged-out window

Don't buy engagement or use coordinated comments. See **social** for writing posts.

## When you change market

If you move from small firms to large ones, or rename, assistants may repeat the old description for a while. Before the change, record answers for both old and new prompts. Update profiles, partner pages, and your site together. Keep pages that still serve existing customers, and tell the team there may be a dip.

## Checklist

- [ ] Prompts include real requirements, not only "best [category]"
- [ ] Price or range, security, integrations, implementation, and terms each have a public page in text
- [ ] Certifications give type and date
- [ ] Profiles, partner pages, and the site agree
- [ ] Docs load without an account
- [ ] Results record cited, recommended, and how you were described
- [ ] Sales tells whoever owns the site when a prospect repeats something wrong
