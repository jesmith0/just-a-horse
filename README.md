# just-a-horse

Free marketing skills for AI agents, for any kind of business or project. No hidden soldiers inside.

The skills are plain text instructions with no sponsors, affiliate links, or product plugs. They don't need accounts or API keys, and they suggest free tools first.

## The lines we draw

These skills won't suggest:

- Lifelike AI people or voices, such as a realistic avatar talking to the camera, even with a label
- AI images or footage of results, places, or events that didn't happen
- Made-up reviews, quotes, or numbers
- Sock puppets, planted posts, or undisclosed paid endorsements
- Buying links to raise search rankings
- Sending, posting, submitting, or spending without your approval

Using AI for copy, illustrations, cartoon animation, editing, and captions is fine.

Every skill includes a short House Rules section covering honesty, AI-made people, and approval. AI agents can still make mistakes, so check their work. [POLICY.md](POLICY.md#where-the-ai-line-is) has more examples.

## Skills

### Start here

| Skill | Use it to |
|---|---|
| [product-marketing](skills/product-marketing/SKILL.md) | Write the shared brief on audience, positioning, and voice that the others read |
| [customer-research](skills/customer-research/SKILL.md) | Learn what people want, in their own words, without scraping |
| [competitor-profiling](skills/competitor-profiling/SKILL.md) | Research competitors from public sources |
| [marketing-plan](skills/marketing-plan/SKILL.md) | Turn goals, budget, and time into a plan |
| [marketing-ideas](skills/marketing-ideas/SKILL.md) | Pick three to five things to try next |
| [marketing-loops](skills/marketing-loops/SKILL.md) | Set up a repeating check, with limits and approval |
| [marketing-psychology](skills/marketing-psychology/SKILL.md) | Learn how people choose, with the evidence and its limits |

### Getting found

| Skill | Use it to |
|---|---|
| [seo-audit](skills/seo-audit/SKILL.md) | Find out why pages don't rank and what to fix first |
| [ai-seo](skills/ai-seo/SKILL.md) | Get cited and described correctly in AI answers |
| [programmatic-seo](skills/programmatic-seo/SKILL.md) | Plan useful pages at scale from real data |
| [site-architecture](skills/site-architecture/SKILL.md) | Organize pages, navigation, and internal links |
| [schema](skills/schema/SKILL.md) | Add structured data that search engines support |
| [content-strategy](skills/content-strategy/SKILL.md) | Decide what to write and in what order |
| [aso](skills/aso/SKILL.md) | Improve an App Store or Google Play listing |
| [competitors](skills/competitors/SKILL.md) | Write fair comparison and alternatives pages |

### Getting talked about

| Skill | Use it to |
|---|---|
| [public-relations](skills/public-relations/SKILL.md) | Find a story worth covering and pitch it |
| [link-building](skills/link-building/SKILL.md) | Earn links and mentions without buying them |
| [free-tools](skills/free-tools/SKILL.md) | Plan free tools people will use and link to |
| [directory-submissions](skills/directory-submissions/SKILL.md) | Pick the few directories worth a listing |
| [launch](skills/launch/SKILL.md) | Plan a launch, or announce what you just shipped |
| [social](skills/social/SKILL.md) | Plan and draft posts, and find conversations worth joining |
| [community-marketing](skills/community-marketing/SKILL.md) | Take part in communities openly, or run your own |
| [referrals](skills/referrals/SKILL.md) | Give people a reason and an easy way to share, and run an affiliate or partner program |
| [influencer-marketing](skills/influencer-marketing/SKILL.md) | Work with creators and sponsor newsletters, with clear disclosure |
| [events](skills/events/SKILL.md) | Plan, promote, sponsor, or speak at events of any size |
| [co-marketing](skills/co-marketing/SKILL.md) | Run joint campaigns with another business, charity, or creator |

### Images and video

| Skill | Use it to |
|---|---|
| [image](skills/image/SKILL.md) | Photograph, design, license, and optimize images |
| [video](skills/video/SKILL.md) | Plan, film, edit, caption, and animate videos |

### Turning visits into use

| Skill | Use it to |
|---|---|
| [copywriting](skills/copywriting/SKILL.md) | Write clear page copy |
| [copy-editing](skills/copy-editing/SKILL.md) | Tighten copy you already have |
| [cro](skills/cro/SKILL.md) | Find out why a page or form loses people |
| [signup](skills/signup/SKILL.md) | Shorten the path to an account, or drop the account |
| [popups](skills/popups/SKILL.md) | Use popups and banners that are easy to close |
| [lead-magnets](skills/lead-magnets/SKILL.md) | Plan a free download, course, or checklist worth signing up for |

### Reaching out and selling

| Skill | Use it to |
|---|---|
| [prospecting](skills/prospecting/SKILL.md) | Find the right clients, stockists, or partners to approach |
| [cold-email](skills/cold-email/SKILL.md) | Write to people who don't know you, where the law allows it |
| [sales-enablement](skills/sales-enablement/SKILL.md) | Prepare quotes, pitches, demos, and answers to objections |
| [lead-management](skills/lead-management/SKILL.md) | Track enquiries, reply on time, and follow up |

### Pricing and keeping customers

| Skill | Use it to |
|---|---|
| [offers](skills/offers/SKILL.md) | Decide what to include, guarantee, and discount |
| [pricing](skills/pricing/SKILL.md) | Set prices, tiers, and price changes |
| [paywalls](skills/paywalls/SKILL.md) | Design upgrade and membership screens with clear terms |
| [onboarding](skills/onboarding/SKILL.md) | Help new users and customers get value early |
| [emails](skills/emails/SKILL.md) | Write welcome, follow-up, order, and donor emails |
| [sms](skills/sms/SKILL.md) | Send texts and WhatsApp messages people agreed to |
| [churn-prevention](skills/churn-prevention/SKILL.md) | Find out why customers leave, and handle cancellations and failed payments |

### Paid ads and measuring

| Skill | Use it to |
|---|---|
| [ads](skills/ads/SKILL.md) | Decide whether ads are worth it, then run them within a budget |
| [ad-creative](skills/ad-creative/SKILL.md) | Write ads and brief a designer |
| [analytics](skills/analytics/SKILL.md) | Track what matters and trust the numbers |
| [conversion-tracking](skills/conversion-tracking/SKILL.md) | Record sales and leads in ad platforms, with consent |
| [attribution](skills/attribution/SKILL.md) | Work out which marketing brings in customers |
| [ab-testing](skills/ab-testing/SKILL.md) | Plan tests and read results without fooling yourself |

## Services

The skills describe the kind of tool a job needs without picking a brand. If you want names, the [services list](services/README.md) has short company profiles with prices, ownership, where data is stored, and limits. It isn't ranked, listings are free, and anyone can [add a company](services/README.md#add-a-company).

## Install

Copy the skills you want into a project. For Claude Code:

```bash
mkdir -p /path/to/project/.claude/skills
cp -r skills/seo-audit /path/to/project/.claude/skills/
```

Other agents may read a different folder, such as `.agents/skills/`. Each skill folder carries its own license, so it can be copied alone.

## Checking changes

The full rules are in [POLICY.md](POLICY.md). Run the check after any change:

```bash
node scripts/check.mjs
node --test tests/*.test.mjs
```

The check catches the company names in [scripts/blocklist.txt](scripts/blocklist.txt), referral links, sales phrases, hidden text, broken links, and incomplete company profiles. It can't catch everything, so a person also reads every change.

## Contributing

Fixes, new skills, and skills for businesses we don't cover yet are all welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Credits

Adapted from [marketingskills](https://github.com/coreyhaines31/marketingskills) by Corey Haines, used under the MIT license. Most of the substance is his and his contributors' work, including crisis communications material from fyscleaning-jpg. This project isn't affiliated with or endorsed by him. See [UPSTREAM.md](UPSTREAM.md) for what changed.

Some references adapt other MIT-licensed work, credited in the license file of each skill that uses it: [skills-marketing-library](https://github.com/retieedra-profound/skills-marketing-library), [ai-visibility-skills](https://github.com/Knowatoa/ai-visibility-skills), [claude-ads](https://github.com/AgriciDaniel/claude-ads), [caveman-marketing](https://github.com/lodar/caveman-marketing), [social-media-research-skills](https://github.com/ScrapeCreators/social-media-research-skills), [seo-skills](https://github.com/Illyism/seo-skills), [local-client-prospector-skill](https://github.com/Kappaemme-git/local-client-prospector-skill), and [codex-first-customer-finder-skill](https://github.com/Kappaemme-git/codex-first-customer-finder-skill).

People whose published ideas shaped a skill are listed in [UPSTREAM.md](UPSTREAM.md#ideas-we-credit).
