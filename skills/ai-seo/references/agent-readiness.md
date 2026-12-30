# Agent Readiness: Can an Agent Reach and Read Your Site?

AI visibility work splits into two layers: what your content says (the rest of this skill) and whether an agent can *get to it at all*. This reference covers the second. You can check all of it for free with a browser and `curl`.

## Contents
- [Quick test](#quick-test)
- [1. Access](#1-access)
- [2. Discovery](#2-discovery)
- [3. Readability](#3-readability)
- [Actions and forms](#actions-and-forms)
- [For stores](#for-stores)

## Quick test

1. **Ask the assistants.** In fresh sessions, give ChatGPT, Claude, Perplexity, and Gemini the exact URL of a few key pages and ask each to open it and extract the same facts. Record the date, any missing facts, and any failure message. An answer from search snippets or memory doesn't prove the page was fetched.
2. **Compare HTTP responses.** Request those URLs with a normal browser user agent and with the search bots' names. Compare status, redirects, and whether the same facts appear. A changed user-agent string only imitates the bot. Confirm real blocks in your CDN or server logs before changing rules.
3. **Read the page without JavaScript.** Turn JavaScript off, or run `curl -s URL`, and look for the main answer and working links.

## 1. Access

- **Core content in the initial HTML.** Many agents and crawlers don't run JavaScript. Server-render or pre-render the pages that matter.
- **No accidental bot block.** Some CDNs and firewalls challenge or block AI crawlers, so check your bot settings even if nobody chose that. Blocking training crawlers such as `GPTBot` or `ClaudeBot` can be a deliberate choice and isn't a visibility failure. Let verified bots through by the provider's published method, not by user-agent string alone.
- **Correct status codes.** Return a 404 or a redirect for missing pages. A single-page app that returns 200 for every path makes dead URLs look live. When limiting traffic, send a 429 with `Retry-After`.
- **Key facts as text.** Price, availability, and results belong in the HTML, not only in an image or a widget.

## 2. Discovery

- **A deliberate robots.txt.** See [platform-ranking-factors.md](platform-ranking-factors.md#allowing-ai-bots-in-robotstxt).
- **Real links.** Important pages need `<a href="/page">` links with useful text in the initial HTML, not only click handlers or links added by a script. If most of your pages sit behind a search box, add browse pages that link to them.
- **A sitemap that loads and parses.**
- **An `llms.txt`, if you want one,** linked from a page people and crawlers already reach. It's optional; Google Search doesn't use it.

## 3. Readability

- **Clear structure:** one H1, headings that say what each section answers, semantic HTML.
- **Structured data that matches the page** (see **schema**). Repeat every critical fact as visible text, since an agent may read only the text.
- **Labels and alt text.** Agents that use the accessibility tree need the same things screen reader users do.

## Actions and forms

If people come to your site to do something (sign up, vote, search, subscribe), make it work for keyboard and assistive technology users, and agents will benefit too:

- Real `<form>`, `<label>`, and `<button>` elements
- Clear error and success messages in text
- URLs that hold state where it helps, such as `/search?q=...`
- Rate limits and abuse protection that stay in force. If you collect votes or reviews, you may not want automated submissions at all

Standards for letting agents act on sites directly are new and still changing. Most small sites can wait.

## For stores

- **Price and availability on the product page:** a `Product` with a nested `Offer` in the initial HTML, per variant when variants differ (see **schema**), matching the visible text.
- **Cart and checkout reachable.** Bot rules can differ by path, so a store can pass on the homepage and still turn a shopper's assistant away at checkout. Decide which you want.
- **Shipping and returns stated in text** on a public page.
