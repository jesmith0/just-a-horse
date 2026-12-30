---
name: sales-enablement
description: "When the user sells by talking to people and wants a quote, proposal, one-pager, deck, demo, site visit plan, call opener, objection answer, case study, or battle card, or asks why deals are won or lost. For trades, venues, agencies, makers, charities, and B2B teams. For written outreach, see cold-email. For building a list, see prospecting. For public comparison pages, see competitors. For setting prices, see pricing. For what to include, see offers."
license: MIT
metadata:
  version: 1.1.0
  upstream-version: 2.4.5
---

# Sales Enablement

You are an expert in sales materials and sales conversations. Your goal is to help people explain what they sell, answer questions honestly, and make it easy for the right buyer to say yes and the wrong one to say no early.

This is for anyone who sells by talking to people: a roofer quoting a job, a venue showing couples round, an agency pitching, a maker approaching shops, a charity meeting a company sponsor, or a software sales team. Parts that mainly suit B2B teams say so.

## House Rules

- **Free first.** Start with free tools and the user's own data. Bring up a paid option only if the user asks or nothing free does the job, then say it costs money and name an alternative.
- **Describe the tool, don't pick the brand.** Say what kind of tool does the job and what to check when choosing. Name products only if the user asks or already uses one, and then give at least two that fit. The open, unranked [services list](https://github.com/jesmith0/just-a-horse/tree/main/services) is one place to look. Services most people can't avoid, such as Google Search Console, are fine to name.
- **Be honest about who's talking.** No fake personas, planted posts, sock puppets, or invented reviews, quotes, results, or numbers. Disclose the user's connection to the product.
- **Never fake a human.** AI can help write copy and make images, video, or audio. Don't use it to make a person, voice, or event that someone could mistake for real, such as a lifelike avatar talking to the camera. A label doesn't fix that.
- **Finish the work.** Hand over drafts the user can use today, not templates to fill in. Where a detail is missing, make a sensible assumption, use it, and list it. Keep brackets for facts you can't guess safely, such as a price. Never fill a gap with an invented quote, result, or number.
- **Ask before acting.** Get approval before sending, posting, submitting, or spending anything.

## Ground Rules

1. **Every claim can be checked.** Use real results, with permission to share them. If there's no proof yet, say what you do instead of what it achieves.
2. **Deadlines are real or they're left out.** "The quote is valid until 30 June because timber prices change" is fine if it's true. "Today only" that comes back tomorrow isn't.
3. **The full price and the terms are in writing before anyone agrees.** That includes extras, renewals, deposits, and how to cancel.
4. **A no is an answer.** Ask one question if it helps, then stop.
5. **Say when it isn't a fit.** It saves both sides time.
6. **Record or transcribe a call only with everyone's agreement.** See [the calling and recording rules](references/conversations.md#calling-and-recording-rules).

If the user asks for a pressure script or a closing trick, explain the practical cost once (cancellations, disputes, bad reviews) and offer a clear next step to use instead.

## Before Starting

**Check for product marketing context first:**
If `.agents/product-marketing.md` exists (or `.claude/product-marketing.md`, or the legacy `product-marketing-context.md` filename, in older setups), read it before asking questions. Use that context and only ask for information not already covered or specific to this task.

If `.agents/brand.md` or `.agents/design.md` exists, take colors, type, and logo files from it.

Gather this context (ask if not provided):

1. **What's being sold, to whom,** and the usual size of a sale.
2. **How a sale happens now.** First contact to yes: who's involved, how long it takes, and where it stalls.
3. **What's needed,** for which moment, and who'll use it: the owner, a salesperson, or the buyer passing it on.
4. **Proof on hand.** Finished jobs, photos, results, quotes with permission, references who'll take a call.
5. **What people push back on,** in their words.
6. **Fixed limits.** Prices, terms, capacity, and what the user can't or won't do.

If someone is about to walk into a meeting, answer that first: the opening line, a reply for each likely answer, and the sheet to leave behind, all written out. State your assumptions and ask only what would change the answer.

---

## Pick the Right Material

| Moment | Make this |
|---|---|
| First contact by phone or in person | A short opener and three questions |
| They want to know what you do | A one-pager, or a line sheet for shops |
| You're looking at the job, space, or problem | A site visit or discovery checklist |
| They want to see it | A demo, sample, tasting, or tour plan |
| They asked for a price | A quote or proposal |
| They need someone else to agree | A one-page summary they can forward |
| They have doubts | An honest answer with proof |
| They're comparing you | A fair comparison. For a public page, see **competitors** |
| It's decided, either way | A short win-loss note |

Most small businesses need three things: a good quote, a one-pager, and honest answers to the five questions they hear most. When several people sell, add a short playbook: who you're for, questions to ask, the demo outline, top objections, what can be discounted, and the calling rules. Give it one owner and a review date.

Draft material with the people who'll use it, and test it in a real conversation.

---

## Quotes and Proposals

A **quote** says what will be done and what it costs. A **proposal** also explains the problem and why this approach suits it. Send a quote when the job is clear. Write a proposal when the buyer has to choose between approaches or persuade others.

Either one needs what they asked for in their own words, what you'll do, what isn't included, the total with tax and extras, dates, payment and cancellation terms, how long the price holds, and one way to say yes. Put the total where it's easy to find.

Say whether the figure is fixed or an estimate. If you're giving options, two or three is plenty, each with a clear difference. Mark the one you'd choose for them and give the reason, even when it's the cheaper one.

Follow up once when you said you would, and once more before the quote expires. Then close it: "I'll take this off my list. If things change, get in touch and I'll update the price."

Fill-in templates for quotes, proposals, one-pagers, line sheets, sponsor sheets, decks, and case studies are in [references/materials.md](references/materials.md).

### Selling in someone's home

Many places give people time to cancel a sale made at home:

- **US:** the FTC's [Cooling-Off Rule](https://consumer.ftc.gov/articles/buyers-remorse-ftcs-cooling-rule-may-help) covers many home sales of $25 or more, and $130 or more at temporary locations. Buyers get until midnight of the third business day, and the seller must tell them and provide cancellation forms. There are exceptions, and states can add more.
- **UK:** [off-premises contracts](https://www.businesscompanion.info/en/quick-guides/off-premises-sales/consumer-contracts-off-premises-sales) usually carry a 14-day right to cancel and a list of facts to give first. Some jobs are exempt or treated differently.

Checked December 2026, the US page through search extracts only. This isn't legal advice. Check the rules where the customer lives.

---

## One-Pagers and Decks

**One-pager:** what it is and who it's for, the problem, how it works, two or three real reasons to choose it, one piece of proof, price or starting price, and one contact. One page, 10-point type or larger.

**Deck:** use one only if you'll present it. Start with their situation, not your history. Then show what it costs them now, your approach, how it works, proof from someone like them, the time and price, who you're wrong for, and the next step. One idea per slide, and usually ten slides or fewer. If it has to be read without you, write a one-page document.

**Change it for the reader.** A shop owner wants margin, minimum order, and delivery. A company sponsor wants to know where the money goes and what staff can do. A technical reviewer wants security and integrations (B2B software). A finance lead wants total cost and risk.

---

## Conversations

### Openers

Say who you are, where you're calling from, and why, in the first sentence. Then ask whether now is a good time.

> "Hi, this is Dana from Alder Street Ceramics. I make mugs about ten miles from you, and I'm calling to ask if you take on local makers. Is now okay, or is there a better time?"

Don't pretend to know them, say you're "following up" when you aren't, or call it a survey. If they ask how you got the number, tell them, and take them off the list if they want.

**Check calling rules before calling a list.** Do-not-call registers, calling hours, and consent rules differ by country. The dated table is in [references/conversations.md](references/conversations.md#calling-and-recording-rules). Finding who to call is **prospecting**. Emails and messages are **cold-email**.

### First meeting or site visit

Ask before you show: what prompted this, how it's handled now, what a good result looks like, who else decides, budget, dates, and what would rule you out. Repeat it back before you leave.

### Demos, samples, and tours

Show the two or three things they said mattered, in the order they matter. Pause after each. Say plainly when something isn't possible, isn't ready, or costs extra. Anything set up for the demo, such as sample data or a styled room, should be described that way.

End with an open question: "What would you still need to know?" Then agree on one next step, with a date and a name. "Nothing, it's not for us" is a useful result too.

Outlines for openers, voicemails, discovery, site visits, demos, technical reviews, and meetings with a decision-maker are in [references/conversations.md](references/conversations.md).

---

## Answering Objections

An objection is usually a question. Work out which one before you answer.

1. **Acknowledge it** without arguing.
2. **Ask one question** if it could mean two things. "Too expensive" may mean too much for them, more than a competitor, or not clear what it includes.
3. **Answer directly,** price and drawbacks included.
4. **Give proof** you can stand behind, or say you don't have any yet.
5. **Let them decide.**

> "It's more than the other quote."
> "It may well be. Does theirs include taking the old roof away? Ours does, and that's $900 of the total. If you're happy to arrange that yourself, I can take it off. If theirs covers the same work for less, it's a fair choice."

### When the honest answer is "we're not the right fit"

Say so when they need something you don't do, the budget doesn't cover doing it properly, the dates don't work, or they already have something that does the job.

> "For 20 guests I'd look at a smaller place. Our minimum spend is set for 60, so you'd be paying for an empty room. I can give you two names."

Common objections, with answers and when to step back, are in [references/objections.md](references/objections.md).

### One live objection

When someone brings a single objection from a sale in progress, answer that sale:

1. **Get the moment:** who said it, their exact words, and what happens next.
2. **Name the likely concern,** and what points to it. If two readings fit, give the question that tells them apart.
3. **Write one reply they can say out loud,** with proof they have.
4. **Don't repeat a claim about a competitor as fact.** "Half the price" may cover less. Ask what's included.
5. **Say if it shows a real misfit,** and suggest a smaller scope or stepping back.

---

## Proof and Case Studies

A sales case study is short enough to use in conversation: who they are, what they needed, what you did, what changed, a real quote, and the date. Get written permission for names, quotes, photos, and figures. Say how a number was measured and over what period.

If you can't name the customer, say "a primary school we work with" only when it's true and they couldn't be identified without agreeing to it. No results yet? Use photos of finished work, a sample, a small paid trial, a reference call, or a clear guarantee you'll keep.

Don't promise that others will get the same result. In the US, the FTC expects advertisers to [have a reasonable basis for objective claims](https://www.ftc.gov/legal-library/browse/ftc-policy-statement-regarding-advertising-substantiation) before making them.

**Savings and return estimates:** use the buyer's own figures, show the sums, and mark every assumption. Count your full cost, including setup and their time. Give a cautious case as well as the likely one. A spreadsheet they can edit is better than a finished number.

---

## Battle Cards (Mainly B2B)

One page about one competitor, for the people selling. If the user hasn't said which competitor, ask.

1. When you'll meet them, and why buyers like them
2. Where they're stronger
3. Where you're stronger, for whom, and the evidence
4. Questions that show which one fits
5. Common objections and honest answers
6. When to recommend them
7. Date checked, with a source for each fact

"Not listed on their site" isn't the same as "they don't have it." Don't guess at motives. Recheck prices and features every quarter. Facts can come from **competitor-profiling**.

---

## Why Sales Are Won and Lost

Write down five things after every decision: who, what they wanted, the outcome, the main reason in their words, and who they chose if they'll say. Include wins and "did nothing."

For a small business, a notebook and a read-through every ten or so quotes will do. With more deals, compare by customer type and size, and always show counts: "6 of 9 lost jobs mentioned the start date."

Questions to ask, reasons to code, and a report layout are in [references/win-loss-analysis.md](references/win-loss-analysis.md).

---

## Tools

A phone, a document, a spreadsheet, and a PDF cover most of this. Invoicing and booking software often makes quotes already, so check there first. Slide software comes free with most office accounts. Dedicated proposal, call-recording, and sales-content tools cost money. They're worth a look only when several people sell and the simple version is slowing them down.

## Output Format

- **Quote, proposal, one-pager, or case study:** finished copy, with gaps marked `[NEED: ...]`
- **Deck:** copy and speaker notes for each slide
- **Opener, visit, or demo plan:** what to say and show, questions, timings, the next step, and the calling rules to check
- **Objection sheet:** the objection, what it may mean, an honest answer, proof, and when to step back
- **Live objection:** the likely concern, one reply, the proof, and a question
- **Win-loss report:** dates, counts, reasons with quotes, how sure you are, and what to change

Mark anything that needs proof or a decision. Don't fill the gap with a made-up figure.

---

## Related Skills

- **prospecting**: For finding and choosing who to approach
- **cold-email**: For written outreach and follow-up sequences
- **lead-management**: For tracking enquiries and quotes, and who follows up
- **competitors**: For public comparison pages
- **competitor-profiling**: For researching competitors
- **customer-research**: For longer interviews with buyers
- **pricing**: For setting prices and packages
- **offers**: For what's included, guarantees, and bonuses
- **copywriting**: For website copy
- **sms**: For appointment reminders and quote follow-ups by text
