# Listing Kit

Most directories, registries, and awesome lists ask for the same facts with different length limits. Fill this kit in once before the first submission, then copy from it. It keeps facts consistent across listings (the same name, URL, pricing, and category everywhere), which makes it easier to tell they're all the same product.

The kit holds the facts and a base version of the copy at each length. Before each submission, adapt the opening sentence and emphasis using [positioning-variations.md](positioning-variations.md). Keep the facts identical; vary the framing.

Save it as `listing-kit.json` (or `.md`) in the repo or a shared folder so later submissions, relaunches, and teammates use the same source.

---

## Gather Before Asking

Fill as much as you can from what already exists, then ask the user only for what's missing:

- `package.json`, `README.md`, and any plugin or registry manifests in the repo
- The homepage `<title>`, meta description, and Open Graph tags
- The pricing, privacy, terms, contact, and API docs pages
- Logo, favicon, and screenshot files in the repo's public or assets folder
- `.agents/product-marketing.md`, if it exists, for audience, competitors, and positioning

Flag anything that doesn't match across sources (two different taglines, an old price on the pricing page) and ask which is current before using it.

---

## Template

```json
{
  "product": {
    "name": "",
    "url": "https://",
    "pricing_url": "",
    "privacy_url": "",
    "terms_url": "",
    "contact_url": "",
    "api_docs_url": "",
    "security_url": "",
    "openapi_url": "",
    "listing_email": "",
    "launch_date": "",
    "company_name_public": "",
    "github_repo": ""
  },
  "copy": {
    "tagline_40": "",
    "tagline_60": "",
    "summary_100": "",
    "summary_160": "",
    "description_500": "",
    "description_150_words": "",
    "awesome_list_line": "- [Name](https://url) - Plain one-line description.",
    "key_features": [],
    "founder_story": ""
  },
  "taxonomy": {
    "primary_category": "",
    "secondary_categories": [],
    "tags": [],
    "alternatives_to": [],
    "audience": "",
    "company_sizes": [],
    "industries": [],
    "integrations": [],
    "platforms": []
  },
  "pricing": {
    "model": "free | freemium | free trial | paid | open source",
    "starting_price": "",
    "free_tier": "",
    "checked_on": ""
  },
  "assets": {
    "logo_svg": "",
    "logo_square_1024": "",
    "logo_square_512": "",
    "favicon": "",
    "og_image_1200x630": "",
    "screenshots_1920x1080": [],
    "screenshots_1280x800": [],
    "demo_video_url": ""
  },
  "agent": {
    "mcp_endpoint": "",
    "mcp_registry_name": "",
    "package": "",
    "install_command": ""
  }
}
```

### Field notes

| Field | Limit | Notes |
|---|---|---|
| `tagline_40` | 40 chars | Launch sites. Say what it does, not a slogan. |
| `tagline_60` | 60 chars | Product Hunt taglines and title fields. Name the category in plain words. |
| `summary_100` | 100 chars | Short-description fields, and the Official MCP Registry `server.json` description (see `agent-registry-files.md` for its limit). |
| `summary_160` | 160 chars | Meta-description-length fields. Who it's for, what goes in, what comes out. |
| `description_500` | ~500 chars | Fields with a minimum or maximum near 500. Some forms reject text under their minimum, so check before pasting. |
| `description_150_words` | ~150 words | Long descriptions. Start from this and adapt per audience with `positioning-variations.md`. |
| `awesome_list_line` | One line | Match each list's format exactly. No hype words, no tracking parameters. |
| `alternatives_to` | 3–5 names | For AlternativeTo, SaaSHub, and "alternative" fields. Only things people would really compare. |
| `company_sizes`, `industries`, `integrations`, `security_url` | — | Business review sites and marketplaces ask for these. List only what's live today; leave blank if it doesn't apply. |
| `listing_email` | — | A role address on the product domain (`hello@`, `press@`), not a personal inbox. |
| `company_name_public` | — | The brand name, not a holding company or personal LLC, unless the directory requires the legal entity. |
| `pricing.checked_on` | — | Date the pricing was last confirmed. Recheck before a new batch. |

Count characters, not words, for the `_40`, `_60`, `_100`, and `_160` fields. Form limits are hard cutoffs, and a cut-off tagline looks careless on the live listing.

### Writing the copy

- Plain, factual sentences. Moderators and awesome-list maintainers reject copy that reads like an ad.
- Skip hype words ("revolutionary," "seamless," "game-changing," "unleash"), exclamation marks, and emoji.
- Name concrete inputs, outputs, integrations, and limits. "Shows which trails allow dogs, by county" beats "powerful trail search."
- Keep claims you can back up. Don't put a user count, rating, or "#1" in a listing unless it's current and sourced.

### Asset sizes

Keep these exported and hosted at stable URLs before the first batch:

| Asset | Size | Used by |
|---|---|---|
| Square logo | 1024×1024 and 512×512 PNG, plus SVG | Most directories; some want a transparent background |
| Small icon | 48–64px PNG or WebP, plus favicon | Directory cards, registries |
| Social image | 1200×630 | Link previews, some launch sites |
| Screenshots | 1920×1080 and 1280×800 | Launch sites and directories; some cap file size, so keep a compressed copy |
| Demo video or GIF | Short | Launch sites |

The Product Hunt gallery uses 1270×760 images and a 240×240 logo (checked 2026-12-29).

---

## Submission Log

Keep one log for every attempt, including skips and rejections, and check it before starting each directory so nothing is submitted twice. A spreadsheet with these columns works, or keep the same fields as JSON:

```json
{
  "directory": "AlternativeTo",
  "submit_url": "",
  "group": "launch board | alternatives | review site | marketplace | api list | mcp registry | niche",
  "status": "submitted | live | rejected | skipped_paid_only | skipped_not_a_fit | needs_human",
  "listing_or_pr_url": "",
  "links_to": "",
  "submitted_on": "YYYY-MM-DD",
  "link_check": "unqualified link observed | nofollow | sponsored | ugc | missing | unverified",
  "visits_30_days": "",
  "notes": ""
}
```

Use `needs_human` for anything the agent stopped on: a CAPTCHA, a login, a payment, a legal agreement, or an unclear category.
