# Platform Specs Reference

Character limits, image sizes, and working advice for each ad platform. Limits change, so confirm in the platform's own ad preview. The Google Performance Max, LinkedIn, TikTok display name, and X post limits were checked against the platforms' help pages in December 2026; the rest were not.

---

## Google Ads

### Responsive Search Ads (RSAs)

| Element | Character Limit | Required | Notes |
|---------|----------------|----------|-------|
| Headline | 30 chars | 3 minimum, 15 max | Any 3 may be shown together |
| Description | 90 chars | 2 minimum, 4 max | Any 2 may be shown together |
| Display path 1 | 15 chars | Optional | Appears after domain in URL |
| Display path 2 | 15 chars | Optional | Appears after path 1 |
| Final URL | No limit | Required | Landing page URL |

**Combination rules:**
- Google selects up to 3 headlines and 2 descriptions to show
- Headlines appear separated by " | " or stacked
- Any headline can appear in any position unless pinned
- Pinning reduces Google's ability to optimize — use sparingly

**Pinning strategy:**
- Pin your brand name to position 1 if brand guidelines require it
- Pin your strongest CTA to position 2 or 3
- Leave most headlines unpinned for machine learning

**Headline mix recommendation (15 headlines):**
- 3-4 keyword-focused (match search intent)
- 3-4 benefit-focused (what they get)
- 2-3 social proof (numbers, awards, customers)
- 2-3 CTA-focused (action to take)
- 1-2 differentiators (why you over competitors)
- 1 brand name headline

**Description mix recommendation (4 descriptions):**
- 1 benefit + proof point
- 1 feature + outcome
- 1 social proof + CTA
- 1 urgency/offer + CTA (if applicable)

### Performance Max

| Element | Character Limit | Notes |
|---------|----------------|-------|
| Headline | 30 chars (3 minimum, 15 max) | Short headlines for various placements; include at least one of 15 chars or fewer |
| Long headline | 90 chars (1 minimum, 5 max) | Used in display, video, discover |
| Description | 90 chars (2 minimum, 5 max) | Accompany various ad formats |
| Business name | 25 chars | Required |

Minimums are what Google requires to publish an asset group without a Merchant Center feed. Google recommends more for Ad Strength: 11+ headlines, 2+ long headlines, 4+ descriptions ([Performance Max specs](https://support.google.com/google-ads/answer/17091269)).

### Display Ads

| Element | Character Limit |
|---------|----------------|
| Headline | 30 chars |
| Long headline | 90 chars |
| Description | 90 chars |
| Business name | 25 chars |

---

## Meta Ads (Facebook & Instagram)

### Single Image / Video / Carousel

| Element | Recommended | Maximum | Notes |
|---------|-------------|---------|-------|
| Primary text | 125 chars | 2,200 chars | Text above image; truncated after ~125 |
| Headline | 40 chars | 255 chars | Below image; truncated after ~40 |
| Description | 30 chars | 255 chars | Below headline; may not show |
| URL display link | 40 chars | N/A | Optional custom display URL |

**Placement-specific notes:**
- **Feed**: All elements show; primary text most visible
- **Stories/Reels**: Primary text overlaid; keep under 72 chars
- **Right column**: Only headline visible; skip description
- **Audience Network**: Varies by publisher

**Best practices:**
- Front-load the hook in primary text (first 125 chars)
- Use line breaks for readability in longer primary text
- Headline should be a clear CTA or value statement

### Lead Ads (Instant Form)

| Element | Limit |
|---------|-------|
| Greeting headline | 60 chars |
| Greeting description | 360 chars |
| Privacy policy text | 200 chars |

---

## LinkedIn Ads

### Single Image Ad

| Element | Recommended | Maximum | Notes |
|---------|-------------|---------|-------|
| Intro text | 150 chars | 3,000 chars | Above the image; truncated after ~150 ([LinkedIn specs](https://www.linkedin.com/help/lms/answer/a426534)) |
| Headline | 70 chars | 200 chars | Below the image |
| Description | 100 chars | 300 chars | Mostly shows on Audience Network |

Images: JPG, PNG, or GIF, up to 5 MB. LinkedIn recommends vertical images, but paid ones run only on phones, so supply a square or landscape version too.

### Carousel Ad

| Element | Limit |
|---------|-------|
| Intro text | 255 chars |
| Card headline | 45 chars |
| Card count | 2-10 cards |
| Card image | 1080x1080, up to 10 MB, no animation or video |

[Carousel specs](https://www.linkedin.com/help/lms/answer/a427022). Keep intro text to 150 characters to avoid it being cut.

### Document Ad

| Element | Limit |
|---------|-------|
| Intro text | 150 chars recommended, 3,000 max |
| Headline | 70 chars recommended, 200 max. Defaults to the file name, so change it |
| File | PDF, DOC, DOCX, PPT, or PPTX. PDF only for lead generation |
| Size | 100 MB and 300 pages |

[Document specs](https://www.linkedin.com/help/lms/answer/a493903). Aim for a few pages with one point each, in type that's readable on a phone.

### Message Ad

| Element | Limit |
|---------|-------|
| Subject line | 60 chars |
| Message body | 1,500 chars |
| CTA button | 20 chars |
| Links | 3 |

[Message specs](https://www.linkedin.com/help/lms/answer/a425533)

### Conversation Ad

| Element | Limit |
|---------|-------|
| Subject line | 60 chars, optional |
| Each message | 8,000 chars. LinkedIn suggests 500 or fewer |
| Buttons | 25 chars each, 5 per message, including the required "Not Interested" |

[Conversation specs](https://www.linkedin.com/help/lms/answer/a426057). Name a real sender who has agreed, and write it as an offer, not as a personal note.

### Lead Gen Form

| Element | Limit |
|---------|-------|
| Headline | 60 chars |
| Details | 160 chars |
| Fields | 12, including up to 3 custom questions of 100 chars |
| Checkboxes | 5, with 500 chars each |
| Thank-you message | 300 chars |
| Image (optional) | 552x200 |

[Form specs](https://www.linkedin.com/help/lms/answer/a423364)

### Thought Leader Ad

Uses a person's own public post, with their approval. The post follows the single image, video, or document specs above. Image, video, and document posts get no button, so put any link in the text. Permission and disclosure rules are in the **ads** skill's B2B guide.

### Text Ad

| Element | Limit |
|---------|-------|
| Headline | 25 chars |
| Description | 75 chars |
| Image | 100x100, up to 2 MB |

**LinkedIn-specific guidelines:**
- Professional tone, but not boring
- Use job-specific language the audience recognizes
- Avoid consumer-style hype ("Amazing!" "Incredible!")
- Use real testimonials only, with permission

---

## TikTok Ads

### In-Feed Ads

| Element | Recommended | Maximum | Notes |
|---------|-------------|---------|-------|
| Ad text | 80 chars | 100 chars | Above the video |
| Display name | N/A | 20 chars (10 in Chinese, Japanese, or Korean) | Brand name ([TikTok specs](https://ads.tiktok.com/help/article/tiktok-auction-in-feed-ads)) |
| CTA button | Platform options | Predefined | Select from TikTok's options |

### Spark Ads (Boosted Organic)

Running a creator's post needs their authorization, and a paid relationship needs the platform's disclosure label.

| Element | Notes |
|---------|-------|
| Caption | Uses original post caption |
| CTA button | Added by advertiser |
| Display name | Original creator's handle |

**TikTok-specific guidelines:**
- Get to the point in the first two seconds
- Use only music licensed for commercial use
- Add on-screen text so the ad works with or without sound
- Vertical video (9:16) is recommended; square and horizontal are accepted

---

## Twitter/X Ads

### Promoted Posts

| Element | Limit | Notes |
|---------|-------|-------|
| Post text | 280 chars | Each link uses 23 of them ([X specs](https://business.x.com/en/help/campaign-setup/creative-ad-specifications)) |
| Card headline | 70 chars | Website card; may truncate sooner on some devices |
| Card description | 200 chars | Website card |

### Website Cards

| Element | Limit |
|---------|-------|
| Headline | 70 chars |
| Description | 200 chars |

**Twitter/X-specific guidelines:**
- Conversational, casual tone
- Short sentences work best
- One clear message per post
- Hashtags: 1-2 max (0 is often better for ads)
- Threads can work for consideration-stage content

---

## Image Sizes

| Platform | Placement | Aspect Ratio | Recommended Size |
|----------|-----------|-------------|-----------------|
| Meta Feed | Single image | 1:1 | 1080x1080 |
| Meta Stories/Reels | Vertical | 9:16 | 1080x1920 |
| Meta Carousel | Square | 1:1 | 1080x1080 |
| Google Display | Landscape | 1.91:1 | 1200x628 |
| Google Display | Square | 1:1 | 1200x1200 |
| LinkedIn Feed | Landscape | 1.91:1 | 1200x628 |
| LinkedIn Feed | Square | 1:1 | 1200x1200 |
| LinkedIn Feed (mobile only) | Vertical | 4:5 | 720x900 |
| TikTok Feed | Vertical | 9:16 | 1080x1920 |
| X Feed | Square | 1:1 | 1080x1080 |
| X Feed | Landscape | 16:9 | 1920x1080 |

Give a designer the size of every placement up front. Each shape needs its own layout; cropping one into another tends to cut off text.

---

## Character Counting Tips

- **Spaces count** as characters on all platforms
- **Emojis** count as 1-2 characters depending on platform
- **Special characters** (|, &, etc.) count as 1 character
- **URLs** in body text count against limits
- **Dynamic keyword insertion** (`{KeyWord:default}`) can exceed limits — set safe defaults
- Always verify in the platform's ad preview before launching

---

## Multi-Platform Creative Adaptation

When creating for multiple platforms simultaneously, start with the most restrictive format:

1. **Google Search headlines** (30 chars) — forces the tightest messaging
2. **Expand to Meta headlines** (40 chars) — add a word or two
3. **Expand to LinkedIn intro text** (150 chars) — add context and proof
4. **Expand to Meta primary text** (125+ chars) — full hook and value prop

This cascading approach ensures your core message works everywhere, then gets enriched for platforms that allow more space.
