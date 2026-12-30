# Choosing and Checking Prompts

Which prompts you check decides what your AI visibility numbers mean. A list stuffed with easy glossary questions will look healthy while you lose every recommendation. This reference covers how to choose prompts, run them by hand, see the background searches, and read the results.

## Contents
- [Start with the question](#start-with-the-question)
- [Build from real demand](#build-from-real-demand)
- [Cover the intent families](#cover-the-intent-families)
- [Keep a stable core](#keep-a-stable-core)
- [Run them so the numbers mean something](#run-them-so-the-numbers-mean-something)
- [See the background searches](#see-the-background-searches)
- [Read results by topic, then fix before you create](#read-results-by-topic-then-fix-before-you-create)
- [Multi-turn conversations](#multi-turn-conversations)

## Start with the question

Write down the decision the numbers will drive before choosing a single prompt. "Do assistants suggest us when someone asks for a site like ours?" needs different prompts from "Did our rewrite fix how they describe our free plan?"

## Build from real demand

Use the words people actually type. In order of preference:

1. Prompts people report directly (a "What did you ask the AI?" follow-up on your how-did-you-hear field)
2. Support messages, sales notes, reviews, and community threads
3. Your Search Console queries, rewritten as someone would phrase them to an assistant

Don't mechanically turn a keyword list into questions. "budget app couples" and "What's a free app for splitting bills with my partner?" can retrieve different sources.

## Cover the intent families

| Family | Example shape |
|---|---|
| Direct questions your pages answer | "Is [thing] [property]?" "What counts as [thing]?" |
| Discovery | "Is there a site or app that does [job]?" |
| Problem | "How do I stop [problem]?" |
| Comparisons and alternatives | "[You] vs [competitor]," "alternatives to [competitor]" |
| Recommendations | "Best [category] for [person or constraint]" |
| Trust | "Is [you] legit?" "Is [you] safe?" "Does [you] have SOC 2?" |
| Price and availability | "Is [you] free?" "Does [you] work on [device]?" |
| Local, shopping, or seasonal | Only when they apply |

Weight families by what they're worth to you. A citation for a definition rarely brings a visitor. For a seasonal product, run the seasonal prompts just before and during the season, and compare with the same weeks last year.

## Keep a stable core

- **Core:** 10–20 prompts that rarely change. This is the set you compare over time.
- **Exploratory:** new ideas that rotate freely. Promote one into the core when it proves useful.
- **Controls:** one prompt where you should always appear (your brand name) and one where you never should. If those move, the engine changed, and your work had nothing to do with it.

Log every change to the list with a date. When two periods used different lists, compare only the prompts they share. Treat each country and language as its own list; see [multilingual-and-commerce.md](multilingual-and-commerce.md).

## Run them so the numbers mean something

The same prompt returns different sources from run to run, so a single answer is an anecdote.

- **Run each prompt 3–5 times per platform**, in a fresh session each time. Turn off memory and custom instructions, or use a logged-out or temporary chat, so the answer isn't shaped by your own history.
- **Record a rate, never a yes or no** ("cited in 3 of 5 runs"), with the platform and date.
- **Compare rates over time.** A drop from 4/5 to 3/5 is noise. A drop from 4/5 to 0/5 that lasts a month is a signal.
- **Record four things separately:** mentioned, recommended, cited, and how you were described.

## See the background searches

Assistants often run their own searches before answering. Knowing them shows which sub-topics you don't cover and which sites the assistant trusts.

- Some assistants list their searches in the answer's expandable steps or sources panel. Look there first.
- For ChatGPT, people have found them in the browser's developer tools (reported August 2026; it may stop working): run a prompt with search on, open the Network tab, refresh the conversation, find the conversation response, and search it for `queries`.

**Use it for** checking coverage, and for spotting third-party sites it searches by name, which are good places to be listed. **Don't use it for** mass-publishing an article per query. That's scaled content, which Google's spam policy names.

## Read results by topic, then fix before you create

Score by topic, not prompt by prompt. For each topic, count how often you and others appear across its prompts and runs. Someone in 18 of 25 runs while you're in 4 is where to start.

For the topics you're losing:

1. **Open the sources the engine cited when others won.** Record the page, the site, and the page type. The same few pages and sites tend to repeat.
2. **Check whether you already have a page that should win.** If it exists, find out why it isn't surfacing (wrong intent, outdated, the answer buried, missing evidence) before writing a new one. One fixed page beats two weak ones.
3. **Sort the cause.** Technical (it can't be crawled or read; see [agent-readiness.md](agent-readiness.md)), comprehension (the AI describes you wrongly; see [answer-accuracy.md](answer-accuracy.md)), or trust (understood but not chosen; see [citations-vs-recommendations.md](citations-vs-recommendations.md)).
4. **Decide the fix:** a better existing page, updated facts, a new page, or third-party sources you're absent from.
5. **Rerun the same prompts** once changes are crawled, and compare per topic.

## Multi-turn conversations

People don't always stop at one prompt. If yours is a product people compare before choosing, write one opening prompt and two or three realistic follow-ups:

| Stage | Typical follow-up |
|---|---|
| Define the need | "What should I look for in a [category]?" |
| Build a shortlist | "Which of these work for [constraint]?" |
| Compare | "How does [A] compare to [B]?" |
| Check | "What do people complain about with [A]?" |
| Choose | "Which would you pick for me?" |

Run the conversation in one session and record, per turn, whether you were mentioned, recommended, cited, or dropped. The turn where you fall off is the gap to fix. Skip this for sites that answer a quick question. For products a company buys, add a turn for each person who has to agree; see [business-buyers.md](business-buyers.md#prompts-to-check).
