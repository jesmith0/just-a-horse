# Audience Targeting Reference

Detailed targeting strategies for each major ad platform.

## Contents
- Google Ads Audiences (Search Campaign Targeting, Display/YouTube Targeting)
- Meta Audiences (Core Audiences, Custom Audiences, Lookalike Audiences)
- LinkedIn Audiences
- Twitter/X Audiences
- TikTok Audiences
- Audience Size Guidelines
- Exclusion Strategy

## Google Ads Audiences

### Search Campaign Targeting

**Keywords:**
- Exact match: [keyword] — most precise, lower volume
- Phrase match: "keyword" — moderate precision and volume
- Broad match: keyword — highest volume, use with smart bidding

**Audience layering:**
- Add audiences in "observation" mode first
- Analyze performance by audience
- Switch to "targeting" mode for high performers

**RLSA (Remarketing Lists for Search Ads):**
- Bid higher on past visitors searching your terms
- Show different ads to returning searchers
- Exclude converters from prospecting campaigns

### Display/YouTube Targeting

**Custom segments:**
- Based on recent search behavior
- Create from your converting keywords
- High intent, good for prospecting

**In-market audiences:**
- People actively researching solutions
- Pre-built by Google
- Layer with demographics for precision

**Affinity audiences:**
- Based on interests and habits
- Better for awareness
- Broad but can exclude irrelevant

**Customer match:**
- Upload email lists
- Retarget existing customers
- Use as a signal for automated campaigns
- Check Google's current eligibility rules first

Google retired similar audiences in 2023. Demand Gen campaigns offer lookalike segments instead.

---

## Meta Audiences

### Core Audiences (Interest/Demographic)

**Interest targeting tips:**
- Start broad and let the creative do the targeting (see [meta-andromeda-playbook.md](meta-andromeda-playbook.md))
- Meta often treats interests as suggestions, so check what your campaign type actually enforces
- Exclude existing customers where the goal is new ones

**Demographic targeting:**
- Age and gender (if product-specific)
- Location (down to zip/postal code)
- Language
- Education and work (limited data now)

**Behavior targeting:**
- Purchase behavior
- Device usage
- Travel patterns
- Life events

### Custom Audiences

**Website visitors:**
- All visitors (last 180 days max)
- Specific page visitors
- Time on site thresholds
- Frequency (visited X times)

**Customer list:**
- Upload emails/phone numbers
- Only upload people whose consent and your privacy policy allow it
- Refresh regularly for accuracy

**Engagement audiences:**
- Video viewers (25%, 50%, 75%, 95%)
- Page/profile engagers
- Form openers
- Instagram engagers

**App activity:**
- App installers
- In-app events
- Purchase events

### Lookalike Audiences

**Source audience quality matters:**
- Use high-LTV customers, not all customers
- Purchasers > leads > all visitors
- Minimum 100 source users, ideally 1,000+

**Size recommendations:**
- 1% — most similar, smallest reach
- 1-3% — good balance for most
- 3-5% — broader, good for scale
- 5-10% — very broad, awareness only

**Layering strategies:**
- Test a lookalike against broad targeting
- Exclude the source audience

---

## LinkedIn Audiences

| Setting | Use it for |
|---|---|
| Job function + seniority | Decision-makers whose titles vary |
| Job title | A specific job. Add every relevant variant |
| Skills | Specialists spread across many titles |
| Company size and industry | Matching who you can serve |
| Company name or list | A set of target accounts |

Starting combinations:

| Selling | Try |
|---|---|
| Accounting software to small firms | Company size 11 to 200, finance function, manager and above |
| Equipment to hospitals | Hospital industry, operations or purchasing function, manager and above |
| A tool for engineers | Skills, plus engineering function |
| To named accounts | Company list, plus function or seniority |

Minimums, defaults to turn off, and rules for contact lists are in [b2b-and-linkedin.md](b2b-and-linkedin.md).

---

## Twitter/X Audiences

### Targeting options:
- Follower lookalikes (accounts similar to followers of X)
- Interest categories
- Keywords (in tweets)
- Conversation topics
- Events
- Custom audiences (your lists)

### Best practices:
- Follower lookalikes of relevant accounts work well
- Keyword targeting catches active conversations
- Less precise, better for awareness

---

## TikTok Audiences

### Targeting options:
- Demographics (age, gender, location)
- Interests (TikTok's categories)
- Behaviors (video interactions)
- Device (iOS/Android, connection type)
- Custom audiences (pixel, customer file)
- Lookalike audiences

### Best practices:
- Younger skew (18-34 primarily)
- Interest targeting is broad
- Creative matters more than targeting
- Let algorithm optimize with broad targeting

---

## Audience Size Guidelines

Rough starting points, not platform rules.

| Platform | Minimum Recommended | Ideal Range |
|----------|-------------------|-------------|
| Google Search | 1,000+ searches/mo | 5,000-50,000 |
| Google Display | 100,000+ | 500K-5M |
| Meta | 100,000+ | 500K-10M |
| LinkedIn | 50,000+ suggested by LinkedIn; 300 to run | Whoever really buys |
| Twitter/X | 50,000+ | 100K-1M |
| TikTok | 100,000+ | 1M+ |

Too narrow = expensive, slow learning
Too broad = wasted spend, poor relevance

---

## Exclusion Strategy

Always exclude:
- Existing customers or users (unless you want them back, or have something else for them)
- Your own staff, if you can
- Recent converters (7-14 days)
- Bounced visitors (<10 sec)
- Irrelevant page visitors (careers, support)
