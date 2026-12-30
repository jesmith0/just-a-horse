# Upstream

Source: https://github.com/coreyhaines31/marketingskills

| | |
|---|---|
| Last reviewed commit | `47035bbd89c1b472dc54c011189d234d68e9c234` |
| Reviewed on | 2026-12-29 |

## Monthly review

```bash
git clone https://github.com/coreyhaines31/marketingskills /tmp/upstream
cd /tmp/upstream
git log --oneline 47035bbd89c1b472dc54c011189d234d68e9c234..HEAD -- \
  skills/ab-testing skills/ad-creative skills/ads skills/ai-seo \
  skills/analytics skills/aso skills/attribution skills/churn-prevention \
  skills/co-marketing skills/cold-email skills/community-marketing skills/competitor-profiling \
  skills/competitors skills/content-strategy skills/conversion-tracking skills/copy-editing \
  skills/copywriting skills/cro skills/customer-research skills/directory-submissions \
  skills/emails skills/events skills/free-tools skills/image \
  skills/influencer-marketing skills/launch skills/lead-magnets skills/link-building \
  skills/marketing-ideas skills/marketing-loops skills/marketing-plan skills/marketing-psychology skills/offers \
  skills/onboarding skills/paywalls skills/popups skills/pricing \
  skills/product-marketing skills/programmatic-seo skills/prospecting skills/public-relations \
  skills/referrals skills/revops skills/sales-enablement skills/schema \
  skills/seo-audit skills/signup skills/site-architecture skills/sms \
  skills/social skills/video
```

Read the diffs and bring over only what helps: factual corrections, expired advice, clearer steps. Rewrite rather than paste. Then run the check, update the commit and date above, and raise `version` in any skill that changed.

Our `lead-management` is their `revops`.

## What we changed

**Every skill**
- Added House Rules and a license file
- Removed `evals/`, which test the original wording
- Removed pointers to skills that aren't in this repo

**product-marketing**
- Added prompts for consumer products alongside B2B

**seo-audit**
- Replaced the vendor table, which included the upstream maintainer's own product, with free tools
- Replaced the AI writing detection guide, which cited AI-humanizer vendors and was framed around sounding human, with a short plain-writing guide
- Removed two hreflang statistics that had no matching source
- Added short B2B guidance

**programmatic-seo**
- Removed a sponsor's section and described kinds of platform instead of brands

**public-relations**
- Replaced the software-focused outlet list with a method for building your own
- Rebuilt the press-request table, which was out of date
- Replaced the paid wire price list and one wire's account instructions with general advice
- Removed fake "Re:" subject lines, guessing at email addresses, and unsourced success rates
- Added how to find trade press and business podcasts

**link-building**
- Removed link sellers and marketplaces, and the guidance on buying followed links
- Replaced the vendor table with free tools
- Added short B2B guidance

**free-tools**
- Removed the list of no-code vendors and a case study that linked to a pricing page
- Added short B2B guidance

**customer-research**
- Removed scraping tools and advice to hide that a conversation is research
- Added rules on consent, privacy, and quoting people
- Added a guide to researching business customers

**ai-seo**
- Removed paid visibility trackers, unsourced citation statistics, and a crawler script
- Checking is by hand, plus the free Google and Bing reports
- Rewrote the B2B material as one guide to business buyers

**schema**
- Corrected required fields against Google's documentation and added rules on honest ratings
- Added notes on business software and quote-only pricing

**site-architecture**
- Described kinds of platform instead of brands and added a lookup-site template
- Added a template for B2B services and suppliers

**content-strategy**
- Removed the CMS vendor comparison and unsourced figures
- Added planning by reader and stage for long purchases

**copywriting**
- Replaced the AI writing detection guide with a guide to sentence shape
- Removed a book plug, an unsourced case study, and invented urgency
- Rewrote the B2B landing page and added what each reader needs

**copy-editing**
- Replaced a scored panel of simulated experts with reading angles
- Removed a word list whose reuse terms were unclear

**cro**
- Removed lead-enrichment vendors, unsourced lift figures, and a script
- Rewrote the demo, quote, and contact-sales guidance for software, trades, and agencies

**signup**
- Removed sales routing based on data lookups, and required that trust lines and consent wording be true
- Added team invites, single sign-on, and work email

**referrals**
- Replaced the affiliate files with one shorter guide to affiliate and partner programs, without vendor tables or unsourced rates
- Merged the review files, and rechecked the rules for G2, Clutch, and Trustpilot
- Removed unsourced referral and churn figures

**social**
- Removed the maintainer's scheduler, scraping and automation, AI voices, engagement bait, and unsourced figures
- Rewrote the X ranking notes from xAI's published code
- Added a LinkedIn guide with dated rules

**launch**
- Removed a partner plug and five unsourced case studies
- Added seasonal timing and disclosure for creators
- Added short B2B guidance

**community-marketing**
- Replaced the community models, which came from the maintainer's book
- Added a check on whether you need a community, and rules for taking part in other people's
- Added short B2B guidance

**directory-submissions**
- Cut several hundred directories to a short list, and removed badge swaps, link-only sites, and domain score targets
- Kept the main software review sites and marketplaces, with the review rules we could confirm

**ads**
- Replaced three B2B playbooks with one guide to B2B and LinkedIn ads, written from official documentation
- Removed connector plugs, unsourced benchmarks, and advice to rank yourself first on a page posing as independent
- Added guidance for free products
- Replaced the Google Search and Meta playbooks with new guides written from Google's and Meta's documentation

**ad-creative**
- Removed AI-generated video and voices, staged message screenshots, and fake press or review formats
- Corrected several platform text limits
- Added LinkedIn format limits and B2B message angles
- Replaced the awareness headline file with a new guide that credits Eugene Schwartz

**analytics**
- Removed the vendor table and updated outdated Google Analytics terms
- Added account-level tracking and B2B sales stages

**ab-testing**
- Removed testing vendors and unsourced win rates, and added notes on low and seasonal traffic
- Added low-volume B2B testing and randomizing by account

**marketing-plan**
- Rewrote it for any organization, with a made-up bike shop as the example
- Removed a disguised client example, funding-stage timelines, a vendor map, and unsourced percentages

**competitor-profiling**
- Replaced the paid tool reference with public sources
- Removed scraping and ways around blocks, and added a rule against posing as a buyer

**competitors**
- Removed ranking yourself first, invented star ratings, footer link lists, and an unsourced data file
- Added disclosure, sources and dates for claims, and US and EU comparison rules

**popups**
- Removed unsourced benchmarks, back-button triggers, countdowns, and escalating offers
- Added rules on closing and declining, accessibility, and Google's interstitial guidance

**lead-magnets**
- Removed unsourced benchmarks and merged several files
- Added consent wording, and required recorded webinars to be labeled

**offers**
- Merged the bonus and software files
- Removed inflated value totals, restrictive refund terms, unsourced lifts, and company examples

**pricing**
- Removed decoy advice, unsourced churn and conversion claims, and company examples
- Added cost floors, more business types, and price disclosure rules

**onboarding**
- Removed unsourced activation figures, company stories, and product-tour vendors

**emails**
- Removed the vendor table, unsourced benchmarks, and misleading subject lines
- Added permission rules, and transactional, shop, and donor emails

**churn-prevention**
- Removed blocked cancellation, discount ladders, fake expiring offers, unsourced benchmarks, and vendor tables
- Added one optional offer beside the Cancel button, and a dated table of cancellation rules

**conversion-tracking**
- Left out about 60 code and template files, because this repo holds only plain text
- Removed the partner product, vendor comparisons, and ways around ad blockers and browser limits
- Added consent rules, and corrected several platform limits against official documentation

**attribution**
- Removed the vendor table, tools that name anonymous visitors, and adding invented ad views to data
- Added a method for businesses with no data team

**influencer-marketing**
- Merged the creator program files, and cut the Telegram file to a short section
- Removed unsourced rates and engagement figures, account warming, and vendor names
- Added dated disclosure rules, free checks for fake followers, and agreement terms

**events**
- Added markets, workshops, open days, and fundraisers, with an in-person checklist
- Removed unsourced attendance and return figures, and planted audience questions
- Added access, photo consent, attendee permission, and labels for recorded webinars

**co-marketing**
- Widened it from software companies to shops, charities, and creators, with B2B in its own file
- Removed campaigns that used other brands' names without permission, and partner-tool vendors
- Added a one-page agreement, consent wording that names each partner, and donation rules

**image**
- Removed generator comparisons, prompts for lifelike people, and generated product shots
- Added photography, product accuracy, licensing, releases, and alt text

**video**
- Removed AI presenters, cloned voices, text-to-speech, generated footage, and vendor tables
- Added phone filming, permissions, music rights, and accessibility
- Replaced external scripts with short examples that stand alone

**prospecting**
- Rewrote it around short, researched lists from public sources and the user's own contacts
- Removed scraping, bought contact data, email guessing, visitor identification, and enrichment vendors
- Added UK and EU privacy rules and a contact record

**cold-email**
- Rewrote it for small numbers of messages, each approved by a named sender
- Removed extra sending domains, warm-up networks, inbox rotation, LinkedIn automation, misleading subjects, and vendor benchmarks
- Added consent rules by country, and examples for trades, charities, and makers
- Removed a claim that Gmail is ending "Send as", which Google's page doesn't say

**sales-enablement**
- Added quotes, site visits, line sheets, and sponsor sheets, and merged the call, demo, and deck files
- Removed a partner tool, pressure scripts, and an unsourced claim about call openers
- Added calling, recording, and home-sale cancellation rules

**sms**
- Added service texts for appointments, orders, shifts, and events
- Removed vendor tables, unsourced benchmarks, and false-urgency texts
- Updated US, UK, and Australian rules, and WhatsApp limits and pricing

**aso**
- Removed paid keyword tools, vendor benchmarks, and a 0 to 100 score that wasn't store data
- Rechecked limits against Apple's and Google's pages, and corrected several

**paywalls**
- Removed paywall vendors, discounts on closing, urgency tests, and leading with a weekly price
- Added store rules and fees by region, publication meters, and donation asks

**marketing-ideas**
- Replaced a list of 139 software ideas with about 35, grouped by situation, for any kind of business
- Removed unsourced company stories, stunts, and a book plug

**marketing-psychology**
- Cut about 60 mental models to nine ideas, each with a source, its limits, and a fair use
- Added a check for pressure, rules on dark patterns, care for vulnerable groups, and popular claims that don't hold up

**lead-management** (upstream `revops`)
- Renamed it and widened it to trades, venues, charities, and wholesalers, with B2B stages in a reference
- Removed vendor recipes, data enrichment, unsourced benchmarks, and fixed scoring tables
- Added a starter spreadsheet, privacy and deletion rules, and worked forecasts

**marketing-loops**
- Rewrote it. A catalog of about 60 loops became 15 for any kind of business, each filled in, plus one full example with instructions, log, and results
- Removed ways to run a whole channel without a person, and one agent's scheduling commands
- Every loop asks before it sends, posts, spends, or changes a live page

**Added after comparing answers with upstream (December 2026)**
- **offers:** replies when people hesitate, a summary to share, and follow-ups
- **emails:** order-day and refill emails, routing for exit answers, and holding a group back to measure
- **pricing:** moving existing clients in steps, with the message and replies to pushback
- **referrals:** asking in person, for practices and local businesses
- **prospecting:** a follow-up schedule for strong signals, and lists with exact filters
- **ai-seo:** a worked example for being cited but not recommended
- **conversion-tracking** and **analytics:** call setup step by step, splitting an inflated total, and duplicate form events
- **attribution:** asking recent buyers, break-even, and fairs as a channel
- **lead-magnets:** finding where people drop off, topics from before the purchase, and a written email example
- **influencer-marketing:** a small-budget method, pricing on useful viewers, and stronger checks
- **sales-enablement:** answering "someone cheaper", and a comparison sheet to leave behind
- **competitors:** usage charges, and marking every unverified claim

## What we left out

- `marketing-council` simulates advice from real, named people, which is close to making up quotes.
- `reverse-engineer-marketing` is over 50,000 words and overlaps with `competitor-profiling`.

## Ideas we credit

These sources informed the text. Upstream names no license for most of them. Where we found one, it's noted. Our wording is our own.

- **Ivan Falco**, [ads-skills](https://github.com/ivangfalco/ads-skills): upstream's Meta decision system, Google Search playbook, and awareness headlines drew on this repo. Its license is MIT plus the Commons Clause, which restricts selling, so on 2026-12-29 we replaced all three with guides written without reference to it. A comparison found no shared run of seven words. Don't bring over upstream changes to those three files.
- **ads:** Marek Dąbrowski (Adlume), Jackson Blackledge (ECHELONN.IO), Corey Haines (*Founding Marketing*), Dara Denney, Cody Schneider, Jon Loomer, Alexander Pauwelyn, Wispr Flow, Sabri Suby
- **ad-creative:** Dara Denney, Oren John, Daniel Hangan (reelclaw-templates)
- **ai-seo:** Ross Simmonds (Foundation Inc.), Jam, Josh Pigford (Initial Commit), Lily Ray (Amsive)
- **referrals:** `Adi29102000-s`, for the review program material
- **cro:** `atorn8`, who brought the screen simplification method upstream
- **marketing-plan:** Corey Haines (*Founding Marketing*), Dave McClure (AARRR), and `imMamdouhaboammar`, who brought the market sizing method upstream
- **offers:** Alex Hormozi (*$100M Offers*)
- **pricing:** Kyle Poyar (Growth Unhinged), for the pricing page teardown, and Ryan Kulp, for the value-to-price ratio
- **onboarding:** Ramli John (boosters and blockers), Brian Balfour (Model-Market Fit)
- **attribution:** Tessa Kriesel, for linking visits to customers and labeling how a source is known
- **influencer-marketing:** `Adi29102000-s`, `SamSon75`, Julia Pintar (Playkit), Rachel Karten, Wispr Flow (newsletter material in [skills-marketing-library](https://github.com/retieedra-profound/skills-marketing-library), MIT), and Courier-Britva, for the messaging channel section
- **events:** `SamSon75`, Corey Haines (*Founding Marketing*), [ai-visibility-skills](https://github.com/Knowatoa/ai-visibility-skills) (MIT) for planning talks, and Alireza Rezvani ([claude-skills](https://github.com/alirezarezvani/claude-skills), MIT) for the webinar idea
- **co-marketing:** Corey Haines (*Founding Marketing*)
- **video:** Elie Steinbock (Inbox Zero), for rendering films frame by frame, Shawn Farsai and Gabe Pereyra ([Harvey](https://www.harvey.ai/blog/how-harvey-is-building-a-frontier-marketing-org)), for shared parts and frame sheets, and `klepfish`, for scripted demo recording
- **prospecting:** Julien Lieben (ColdIQ), for team-change signals, Cody Schneider, for asking for introductions, and Firecrawl's podcast index, for researching podcasts
- **cold-email:** [claude-cold-email](https://github.com/cmj-hub/claude-cold-email) and [cold-email-coach](https://github.com/MADEVAL/cold-email-coach) (both MIT), for quoting a real reason to write
- **sales-enablement:** `jmclaughlin724`, for the FTC guidance on supporting claims
- **sms:** `Inflimity`, who brought the WhatsApp material upstream
- **paywalls:** Blake Anderson ([ai-app-playbook](https://github.com/blakeandersonw/ai-app-playbook), MIT), for the app store checklist
- **lead-management:** `eliasstravik`, whose MIT-licensed toolkit upstream cites for handling incoming enquiries
