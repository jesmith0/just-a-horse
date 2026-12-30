# Platforms and Migration

Where the site gets built, how new pages join an existing site, and how to move platforms without losing search traffic. Load this when the user asks which builder or CMS to use, wants to add a section or landing pages to an existing site, or is planning a migration.

The architecture (pages, hierarchy, URLs, internal links) comes first and doesn't depend on the platform. Pick the platform that can carry the architecture you planned, not the other way round.

## Contents
- Choosing Where to Build
- The Options
- Adding Pages to an Existing Site
- Migrating Without Losing Traffic

---

## Choosing Where to Build

Ask these before suggesting any platform. The answers usually narrow the field to two or three.

1. **Who edits the site after launch?** Someone who never touches code, a designer, or a developer? The best platform for one is rarely the best for another.
2. **What does the site have to do?** A marketing site, a blog or resource library, pages at scale from data, a store, logged-in product screens? Marketing builders handle the first three; stores and apps usually belong elsewhere and get linked or proxied.
3. **How many pages, and from what data?** A few dozen hand-built pages suit almost anything. Hundreds or thousands of templated pages need a CMS or database with the item limits to match (see **programmatic-seo**).
4. **What has to connect?** Forms, email, analytics, payments, the product's own login. Check the integrations that matter before falling for the editor.
5. **How much lock-in is acceptable?** Can you export the code and content and host it elsewhere? Hosted builders trade portability for convenience.
6. **What does it cost at the real size?** Per-site, per-seat, per-CMS-item, and usage-based pricing diverge fast as a site grows. Price the plan you'll need in a year.

## The Options

Kinds of platform, not brands. Check current plans, limits, and free tiers before committing.

| Option | What it is | Good fit | Watch out for |
|---|---|---|---|
| **Stay where you are** | The platform the site already runs on | Most cases where the problem is content or structure | Real limits on page types or volume |
| **Open-source CMS** (such as WordPress) | Free software with a large plugin ecosystem; you pay for hosting | Content-heavy sites, full ownership | Plugin sprawl, security updates, and performance that depends on hosting and theme |
| **Hand-coded with an open-source framework** | Your own codebase on a host of your choice, often with a free tier | Full control and portability, technical makers, sites tied closely to the product | Content edits need code unless you add a CMS; you own performance and SEO basics |
| **Visual website builder** | Paid design-led editor with CMS and hosting | Sites owned by a designer or a non-coder who wants fine visual control | CMS item limits by plan, add-on costs, harder to move off |
| **All-in-one small business builder** | Paid templates with hosting, booking, and store features | Small businesses that want everything in one place | Less control over code and structure; harder to migrate off |
| **Landing-page tool** | Paid builder for campaign pages | Heavy paid-ad testing | Pages often live on a separate system; most small sites can build these on their own platform |
| **AI site or app builder** | Generates a site or app from prompts | Prototypes and simple sites | Check code export, SEO controls, whether pages render without JavaScript, and what it costs to keep |
| **Headless CMS plus framework** | Content in a CMS, presentation in code | Several editors, frequent content, and a developer on hand | Two systems to run |

**There's rarely one right answer.** Recommend two or three kinds that fit the answers above, include a free one, say what would tip the choice between them, and keep the current platform in the running. If the existing site works and the problem is content or structure, moving platforms usually costs more than it fixes.

## Adding Pages to an Existing Site

Often the job isn't a new site; it's a new section (a blog, landing pages, a resource library, pages at scale) on a site that already exists. Where those pages live is mostly an operational choice: Google doesn't prefer subfolders or subdomains for ranking, but a subpath keeps the section inside the main site's structure, sitemap, and internal links with less work.

| Approach | How it works | SEO effect | When to use |
|---|---|---|---|
| **Same platform** | Build the section in the existing site's CMS | Simplest: shares the site's structure, sitemap, and internal links | The existing platform can handle the page type and volume |
| **Subpath via reverse proxy** | Serve `example.com/blog` from another system through a proxy or edge router (your host's rewrite rules, a CDN's edge functions, or a web server such as Nginx) | Behaves like same-platform pages, as long as they're fully rendered, canonical to the main domain, and linked from it | A different tool is better for the section, and you want it to share the main domain's structure and links |
| **Subdomain** | `blog.example.com` or `go.example.com` on another system | Google says it has no inherent ranking preference between subdomains and subfolders; in practice a subdomain needs its own internal links and sitemap, and links between the two matter more | Campaign landing pages, paid-traffic pages you don't want indexed, or when a proxy isn't worth the setup |
| **Separate domain** | A new domain for the section | Starts from zero | Rarely, for a genuinely separate brand |

**Reverse-proxy checklist:**
- The proxied pages return the main domain in their canonical tags, sitemap, and Open Graph URLs, not the origin's.
- Asset paths (CSS, JS, images, fonts) are routed too, or the pages break.
- The origin (for example `origin.example.com`) isn't indexed separately: protect it by hostname (a password, an IP allowlist, or an `X-Robots-Tag: noindex` header set only on the origin hostname). Then confirm the proxied production responses carry no `noindex` in their HTML or headers, because an origin-wide `noindex` can pass straight through the proxy and deindex production. A `robots.txt` block alone doesn't prevent indexing.
- Analytics and consent run on both systems, configured for one domain.
- Test on a staging subdomain before switching production routing.

Some hosted platforms offer to do this routing themselves. That puts the vendor in front of the whole domain, which is the trade-off to weigh.

## Migrating Without Losing Traffic

A platform migration is an SEO event. Common causes of lost traffic are changed URLs without redirects, lost metadata, and broken internal links.

**Before:**
1. **Crawl the current site** (your sitemap plus a short script, a free crawler, or the platform's export) and save every URL, title, meta description, canonical, H1, and status code.
2. **Pull the pages that matter** from Search Console and analytics: top pages by clicks, impressions, conversions, and backlinks. These get the most care.
3. **Keep URLs where you can.** The safest migration changes the platform and nothing else. If URLs must change, map every old URL to its new one.
4. **Check what the import carries.** Many CMS imports move content but not routes, metadata, redirects, or structured data. Plan to rebuild what's missing.
5. **Build the redirect map**: one-to-one 301s from each old URL to its closest new equivalent. Never redirect everything to the homepage.

**At launch:**
- Deploy redirects at the same moment as the switch.
- Submit the new sitemap and keep the old one available briefly so search engines see the redirects.
- Spot-check the top pages: content, title, meta, canonical, schema, and that they return 200.
- Confirm analytics, conversion tracking, and forms work (see **launch**).

**After:**
- Watch Search Console for 404s and coverage drops daily for two weeks, then weekly. Fix missing redirects as they appear.
- Compare traffic to the same period before, by page. A dip of a few weeks can be normal; a sustained drop on specific pages usually means a missing redirect or lost content.
- Update internal links to the new URLs instead of relying on redirects.
