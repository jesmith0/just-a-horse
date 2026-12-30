# Platform Notes and Crawler Controls

What to check for each AI search platform, and how to set crawler access. No platform publishes its full source-selection logic, so this sticks to what's documented and what you can test.

**Evidence order.** (1) Official documentation, (2) controlled experiments, (3) large observational datasets, (4) practitioner case studies. When official guidance and observational data conflict, follow the documentation.

## Contents
- [The Fundamentals](#the-fundamentals)
- [Google AI Overviews and AI Mode](#google-ai-overviews-and-ai-mode)
- [ChatGPT](#chatgpt)
- [Perplexity](#perplexity)
- [Microsoft Copilot](#microsoft-copilot)
- [Claude](#claude)
- [Meta AI](#meta-ai)
- [Allowing AI Bots in robots.txt](#allowing-ai-bots-in-robotstxt)
- [Where to Start](#where-to-start)

---

## The Fundamentals

1. **Be in the index.** If a platform's search backend doesn't hold your page, it can't cite it.
2. **Be crawlable for discovery.** Allow the relevant search crawler through robots.txt and your firewall. Training controls are separate.
3. **Be easy to extract from.** Clear structure and paragraphs that stand on their own.

---

## Google AI Overviews and AI Mode

These use Google's own index and core ranking systems, so ordinary SEO is the work.

- Make sure the page is indexed and eligible to show with a snippet
- Answer the question plainly, with original information or first-hand detail
- Cover the topic's natural sub-questions, and link related pages together
- Name your sources, and say who wrote the page when expertise matters
- Read the Generative AI performance reports in Search Console

**Opting out.** Under Settings → Search generative AI, [Search Console](https://support.google.com/webmasters/answer/16908024) lets an owner exclude a property from AI Overviews, AI Mode, and generative AI in Discover. That gives up the visibility too. It doesn't affect the rest of Search or control training, which is `Google-Extended`. Child properties inherit the parent's setting by default. Explain the trade-off and get agreement before changing it.

---

## ChatGPT

- Allow `OAI-SearchBot`. OpenAI says sites opted out of it won't be shown in ChatGPT search answers
- Submit your site to Bing Webmaster Tools as well, since ChatGPT also uses third-party search results
- Write the direct answer the question deserves
- Keep facts current on topics that change

---

## Perplexity

Perplexity shows its sources with clickable links, which makes it the easiest engine to study. Run your prompts and read what it cites.

- Allow `PerplexityBot`. Perplexity says it's used for search results, not training
- Write self-contained paragraphs
- Publish useful reports as a web page, not only behind a form

---

## Microsoft Copilot

Copilot draws on Bing's index.

- Submit your site and sitemap to Bing Webmaster Tools (free)
- Read its [AI Performance report](https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview) (public preview since February 2026): how often your pages are cited, which pages, and a sample of **grounding queries**, the phrases the AI used to retrieve cited content. Those aren't necessarily what the user typed
- Use IndexNow to tell Bing about new and updated pages
- Make sure `Bingbot` has full crawl access

---

## Claude

Reports in March 2025 found that Claude's web search appeared to use Brave Search ([TechCrunch](https://techcrunch.com/2025/03/21/anthropic-appears-to-be-using-brave-to-power-web-searches-for-its-claude-chatbot/)). Anthropic also runs its own search crawler, so treat Brave as something to check, not the whole picture.

- Search for your site and key terms at search.brave.com
- Decide separately on `Claude-SearchBot` (search), `Claude-User` (a user asked), and `ClaudeBot` (training)

---

## Meta AI

- Allow `meta-webindexer`. Meta says that helps it cite and link to your content in its AI products
- Decide on `meta-externalagent` (training) separately
- Leave `facebookexternalhit` allowed, or links shared on Meta's apps can lose their title and image
- Test real prompts in the app and log the results with dates

---

## Allowing AI Bots in robots.txt

If you're happy to be crawled by everyone, a plain `User-agent: *` group is enough and you don't need to name any bot. Name one only for a deliberate exception. This example allows everything except model training:

```text
User-agent: *
Allow: /

# Model training opt-out (your choice)
User-agent: GPTBot
User-agent: ClaudeBot
User-agent: meta-externalagent
Disallow: /

# Gemini training and grounding opt-out (your choice)
User-agent: Google-Extended
Disallow: /
```

A bot follows the most specific group that names it and ignores the `*` group, so repeat any private paths inside each named group that isn't fully disallowed. Check firewall and CDN rules as well.

| Token | Purpose | robots.txt |
|---|---|---|
| `OAI-SearchBot` | ChatGPT search | Followed |
| `ChatGPT-User` | A user asked | May not apply |
| `GPTBot` | Training | Followed |
| `PerplexityBot` | Perplexity search | Followed |
| `Perplexity-User` | A user asked | Generally ignored |
| `Claude-SearchBot` | Claude search | Followed |
| `Claude-User` | A user asked | Followed |
| `ClaudeBot` | Training | Followed |
| `meta-webindexer` | Meta AI search | Followed |
| `meta-externalagent` | Training and product improvement | Followed |
| `meta-externalfetcher` | A user asked | May be bypassed |
| `Google-Extended` | A control token, not a separate crawler | Doesn't affect Google Search |

Checked December 2026. Verify names and consequences in the maintained documentation: [OpenAI](https://developers.openai.com/api/docs/bots), [Perplexity](https://docs.perplexity.ai/docs/resources/perplexity-crawlers), [Anthropic](https://privacy.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler), [Meta](https://developers.facebook.com/docs/sharing/webmasters/web-crawlers), and [Google](https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers).

---

## Where to Start

Go where your audience is. For most sites:

1. **Google** first, because the SEO work counts twice
2. **Bing Webmaster Tools** next. It's free, quick, and covers Copilot
3. **ChatGPT and Perplexity** by hand: check access, run your prompts, fix what you find
4. **Claude and Meta AI** if your audience uses them

If you sell to businesses, ask customers which assistant their company provides. Where that's Copilot, move it up.
