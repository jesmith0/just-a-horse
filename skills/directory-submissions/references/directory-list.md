# Directory List

A short list of places worth considering. Every site here except those marked otherwise loaded and looked active on 2026-12-29. Costs and rules change, so read the submit page before relying on a detail.

Listing here isn't a recommendation to submit. Use the three questions in Step 2 of [SKILL.md](../SKILL.md) for each one.

## Contents
- [Launch Boards](#launch-boards)
- [Alternative and Product Directories](#alternative-and-product-directories)
- [Public API Lists](#public-api-lists)
- [MCP Registries](#mcp-registries)
- [Business Software Review Sites](#business-software-review-sites)
- [App and Integration Marketplaces](#app-and-integration-marketplaces)
- [Niche Directories and Resource Pages](#niche-directories-and-resource-pages)
- [Only If They Fit](#only-if-they-fit)
- [Signs to Skip a Directory](#signs-to-skip-a-directory)

## Launch Boards

| Site | Fits | Cost and terms |
|---|---|---|
| [Product Hunt](https://www.producthunt.com) | Products early adopters can try | Free. See the Product Hunt section in SKILL.md. Blocks automated checks, so open it in a browser |
| [Show HN](https://news.ycombinator.com/showhn.html) | Things you built that people can try | Free. See the Show HN section in SKILL.md |
| [Uneed](https://www.uneed.best) | Indie products | Free line assigns a date at least 50 days out and can take months. A free launch that ends below an upvote score of 10 is unpublished and can't rejoin the free line. Paid options skip the wait |
| [Launching Next](https://www.launchingnext.com/submit/) | Startups and side projects | Free, editor's choice; paying speeds up the review |
| [Fazier](https://fazier.com) | Indie products | Launches daily. Check the current terms |
| [Microlaunch](https://microlaunch.net) | Indie products | Launches run for a month. Check the current terms |
| [DevHunt](https://devhunt.org) | Developer tools and APIs only | Check the current terms |

Most of these boards are visited largely by other makers. That's useful for feedback and less so for reaching the public or company buyers. One or two is plenty unless makers are your customers.

## Alternative and Product Directories

| Site | Fits | Notes |
|---|---|---|
| [AlternativeTo](https://alternativeto.net) | Software, apps, and websites people compare | List it as an alternative only to things people would really swap it for. Blocks automated checks, so open it in a browser |
| [SaaSHub](https://www.saashub.com/submit) | Software and web apps | Has a free submission |
| [Indie Hackers products](https://www.indiehackers.com/products) | Independently built products | A product page alongside the community |
| [SideProjectors](https://www.sideprojectors.com) | Side projects | Also a marketplace for selling projects, so be clear if yours isn't for sale |

## Public API Lists

For a public API with a free tier. Link to the docs.

| List | How to submit | Notes |
|---|---|---|
| [public-apis](https://github.com/public-apis/public-apis) | Pull request | Very large audience and still merging PRs as of 2026-12-27. Needs full free access or a free tier, and rejects marketing. Entries give the auth type, HTTPS, and CORS support. Read its [contributing guide](https://github.com/public-apis/public-apis/blob/master/CONTRIBUTING.md) |
| [APIs.guru](https://apis.guru/add-api) | Web form | A directory of machine-readable definitions. Needs a stable URL to an OpenAPI or similar file. Its repo was last updated in April 2026, so expect a slow response |

**Before submitting an API:**
- Docs are public and show one request that works when pasted
- Limits, attribution terms, and any key requirement are stated
- HTTPS works, and CORS behavior is known and documented
- The API is meant to last. A list entry that breaks gets removed

## MCP Registries

Only if you ship an MCP server. Publish to the official registry first; steps are in [agent-registry-files.md](agent-registry-files.md).

| Registry | Notes |
|---|---|
| [Official MCP Registry](https://registry.modelcontextprotocol.io) | Published with a command-line tool. Other directories can read from it |
| [Glama](https://glama.ai/mcp/servers) | Add or claim from a public GitHub repo |
| [Smithery](https://smithery.ai) | Web form or command line; needs a login |
| [MCP.so](https://mcp.so) | Free form |

## Business Software Review Sites

For software that companies buy, once you have customers who could review it. An empty profile tells a buyer little, so pick the one or two your buyers use. Ask recent customers which they looked at, and see which come up when you search your category.

| Site | Notes |
|---|---|
| [G2](https://sell.g2.com/create-free-profile) | Free profile you can claim. Paid plans add branding, analytics, and leads, and aren't needed for a correct listing |
| [Capterra](https://www.capterra.com), [Software Advice](https://www.softwareadvice.com), [GetApp](https://www.getapp.com) | Now part of G2, which announced the purchase in January 2026. Check the current vendor terms. Blocks automated checks, so open it in a browser |
| [TrustRadius](https://www.trustradius.com) | Reviews of business technology. Check the current vendor terms. Blocks automated checks, so open it in a browser |

Keep the category, starting price, integrations, and company size accurate, and check them each quarter. Paid clicks and lead packages on these sites are advertising; judge them on the customers they bring (see **ads**). Review rules are in [SKILL.md](../SKILL.md#reviews-on-listing-sites).

## App and Integration Marketplaces

If your product connects to a platform your customers already use, list it there. People browsing already have the other half.

- **Where:** the platform's own store, such as the [Slack](https://slack.com/marketplace), [Atlassian](https://marketplace.atlassian.com), or Shopify one, or the equivalent for the accounting, CRM, or shop system your customers name most
- **Before submitting:** read the listing requirements, security review, fees or revenue share, and support duties. Reviews can take weeks and some have a cost
- **In the listing:** say what syncs, in which direction, what access it asks for and why, and what it costs on your side
- **Afterwards:** keep it working. A broken integration earns bad reviews in front of the people you want
- **On your own site:** give the integration its own page and link the two

Don't build an integration only to get a listing.

## Niche Directories and Resource Pages

These often matter more than the lists above, because the visitors already care about the topic. There's no master list, so find them:

- `[topic] directory`, `[topic] "submit a site"`, `[topic] "suggest a resource"`
- `[topic] inurl:links`, `[topic] inurl:resources`, `[topic] "useful websites"`
- `awesome [topic]` on GitHub
- Subreddit wikis, fan wikis, and forum resource threads for the topic
- Where similar sites are listed: search a similar site's name in quotes and leave out its own domain, such as `"similar site" -site:similarsite.com`
- For business products: trade association member or supplier directories, exhibitor lists from industry events, partner directories of companies you work with, and public registers of approved suppliers. Some come with a membership fee, so judge the membership on its own worth
- Library, school, club, and local organization resource pages, where the product suits them

Many are run by one person. Write to them as you would to a person: what it is, why their visitors would use it, that you made it, and no follow-up beyond one. On wikis, follow the rules on conflicts of interest and suggest the link on a talk page instead of adding your own.

## Only If They Fit

- **App stores and browser extension stores:** if there's an app or extension, that listing matters more than any directory.
- **Local listings:** only for a business with premises or a service area.
- **Web design galleries,** such as [Land-book](https://land-book.com): only if the design is the point. Visitors are mostly designers.
- **Wikidata:** only if the product meets its [notability policy](https://www.wikidata.org/wiki/Wikidata:Notability). Don't create entries to promote something.
- **AI tool directories:** only if AI is what the product does for people. There are hundreds, and most have few visitors. Pick one or two you've seen real people use.

## Signs to Skip a Directory

- The main thing it sells is links, or it advertises a domain score to submitters
- A free listing requires a badge or link on your site
- The newest listings are months old, or all look machine-written
- It offers to submit you to hundreds of other directories
- Outbound links are mostly gambling, loans, essays, or other unrelated topics
- The domain is parked, for sale, or slightly different from the one you were given
- It asks for a password to another service, or for payment before showing terms
