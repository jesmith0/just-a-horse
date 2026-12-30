# Static Ad Template Library

Layout templates for static (image) ads on Meta, Instagram, LinkedIn, and display. Each is a framework with slots for the brand's own copy. They work for writing concepts or for briefing a designer.

## How to Use This Library

1. **Ground first.** Read the inputs (past ads, reviews, ad comments, brand voice) before writing anything. See "Grounded Inputs" in SKILL.md.
2. **Pick for the audience.** People who have never heard of you usually need the situation or the story: Founder Message, Origin Story, Exaggerated Visual, Signs Checklist, Grid. People already comparing need specifics: Us vs. Them, FAQ Card, Simple Guarantee, Customer Quote. These are starting guesses. The account's own results override them.
3. **Spread out.** Try several different templates rather than several versions of one.
4. **Write the visual description.** Give a designer enough direction to make it without guessing.

## Rules

- Every concept includes: **template name, headline copy, body copy, visual description, source**
- The source is the review, past ad, comment, or product fact the concept is based on. No source, no concept
- Real names, real numbers, real quotes only, with permission for anything a customer said
- Quote customers exactly or write in the brand's own voice. Don't blur the two
- The ad should look like an ad from this brand. Never style one as a private message, a system alert, a news story, or someone else's post
- **The example lines below only show structure.** Their numbers, guarantees, and offers are invented. Never carry one into a real ad

---

## The Templates

### 1. Headline Statement

Bold one-line claim. Single product hero shot. Minimal background. The headline does all the work.

- **Structure**: One dominant text line (60%+ of visual weight), product image, logo small
- **Copy slot**: One claim specific enough to stop the scroll
- **Consumer example**: "The last greens powder you'll ever buy."
- **Software example**: "Close your books in 3 days, not 3 weeks."
- **Source it from**: Your strongest winning-ad hook or the most repeated benefit in reviews

### 2. Us vs. Them

Side-by-side comparison. Competitor or "old way" on the left (grayed out), your product on the right (full color). 4-6 comparison rows.

- **Structure**: Two columns, check/cross marks per row, your side visually alive
- **Copy slot**: Comparison rows — each row a real, checkable difference, including one where the other option is as good if that's the truth
- **Consumer example**: "Their multivitamin: 13 ingredients. Ours: 60."
- **Software example**: "Spreadsheets: 6 hours a week. Us: 6 minutes."
- **Source it from**: Reviews that mention switching, or comments comparing you to a competitor

### 3. Stat Callout

One dominant number takes up 60% of the visual. Supporting context below.

- **Structure**: Giant stat, one line of context, product or logo anchor
- **Copy slot**: A real, defensible number — measurement beats superlative
- **Consumer example**: "[Real number] loaves from one jar."
- **Software example**: "[Measured number] hours saved per person, per week."
- **Source it from**: Case studies, product analytics, or survey data — never invent the number

### 4. Customer Quote

One real thing a customer said, set as a quote in your own brand's design. It can come from a review, an email, or a public post.

- **Structure**: The quote large, the name the customer agreed to show, where and when it was said, product or logo small
- **Copy slot**: Their exact words. Pick the one specific, surprising line; generic five-star praise is easy to scroll past
- **Consumer example**: "[Exact words from one customer]" with their first name and "Google review, March"
- **Software example**: "[Exact words from one customer]" with their name and role, if they agreed to both
- **Compliance note**: Get the customer's permission for ad use, and check the review site's terms before using its logo or star graphics. Don't mock up a review-site card, tweet, or forum post, even with real words in it. If you use a screenshot of a real post, use the actual screenshot, uncropped where the crop would change the meaning. Disclose any incentive or connection
- **For several quotes**: Use up to three, each covering a different objection or benefit. Never merge two people's words
- **Source it from**: `inputs/reviews/`, word for word

### 5. Before / After

Split image with arrow between. Transformation framing — product results, workflow, or visual proof.

- **Structure**: Two panels, arrow or divider, minimal copy labeling each state
- **Copy slot**: Label the states in the customer's words ("Sunday-night spreadsheet dread" → "Reports send themselves")
- **Consumer example**: A cluttered hallway, then the same hallway with the rack fitted. Same place, same light
- **Software example**: Cluttered 6-tab workflow → one clean dashboard
- **Compliance note**: Both images must be real, unedited, and of the same subject. Before/after claims are regulated in health, finance, and beauty — verify platform policy before using
- **Source it from**: Transformation language in reviews ("I used to X, now I Y")

### 6. Problem / Solution

Pain point on top (text or image), product as the answer below.

- **Structure**: Two zones — tension above, relief below
- **Copy slot**: The pain in the customer's exact words, then the product's one-line answer
- **Consumer example**: "Tired of 6 supplements every morning?" → one scoop visual
- **Software example**: "Your CRM knows nothing about product usage." → integration screenshot
- **Source it from**: The most common pain phrasing in `inputs/reviews/` — verbatim beats paraphrase

### 7. Founder Message

A plain-text or handwritten note from the founder, in their own words.

- **Structure**: Note-style layout, real founder name and photo, no product glamour shot
- **Copy slot**: "I built this because..." — one honest paragraph, no marketing polish
- **Consumer example**: "Hey, I made this because every 'healthy' snack was secretly candy."
- **Software example**: "I ran RevOps for 6 years. This is the tool I kept wishing existed."
- **Source it from**: The actual founding story, from the founder. They write or edit the final text themselves

### 8. Feature Spotlight (Ingredient Spotlight)

Product hero in the center, 4-6 callout boxes around the edges highlighting key components.

- **Structure**: Center image, radiating callouts, each callout 3-6 words
- **Copy slot**: The components buyers actually ask about — not your full feature list
- **Consumer example**: Product bottle with callouts per key ingredient and what it does
- **Software example**: Dashboard screenshot with callouts on the 4 features reviews mention most
- **Source it from**: Which features/ingredients appear most in reviews and comments

### 9. Lifestyle Hero

Product in use in a real environment. Minimal copy. Aspirational, not salesy.

- **Structure**: One photograph does the work; a short line and logo at most
- **Copy slot**: 5-8 words, identity-flavored ("Mornings, handled.")
- **Consumer example**: Product on a kitchen counter mid-routine
- **Software example**: The tool on-screen in a real work moment (standup, close call, ship day)
- **Source it from**: Real photos of the product in use; the words customers use about themselves

### 10. Numbered List

"5 reasons [audience] use [brand]." Icons next to each point.

- **Watch out**: A common format, so it needs unusually specific reasons to stand out
- **Structure**: Numbered rows, icon + short line each, product anchor at bottom
- **Copy slot**: Each reason a distinct angle — pain, outcome, proof, differentiator, price
- **Consumer example**: "5 reasons runners gave us for switching"
- **Software example**: "4 things finance teams stopped doing by hand"
- **Source it from**: Aggregate the most common switching reasons across reviews

### 11. FAQ Card

A common objection as the question, answered directly.

- **Structure**: Question prominent, answer concise, product anchor
- **Copy slot**: The objection *as customers phrase it* — the recognition is the hook
- **Consumer example**: "Will it fit a small kitchen? Yes. It's 20 cm wide."
- **Software example**: "Do I need an account? No. Try it first."
- **Source it from**: `inputs/comments/` — the objections people post publicly under your ads

### 12. Competitor Callout

Name a specific competitor (or the category default) and explain the difference. Bold but factual.

- **Structure**: Their name vs. yours, one clear axis of difference
- **Copy slot**: A difference you can defend with facts — comparative claims invite scrutiny
- **Consumer example**: "Like [competitor], minus the 14g of sugar."
- **Software example**: "[Competitor] charges per seat. We don't."
- **Compliance note**: Comparative advertising must be truthful and substantiatable; some platforms restrict naming competitors
- **Source it from**: Competitor mentions in reviews and comments — customers name the alternative for you

### 13. Origin Story

Founder photo with the why-we-built-this narrative. Longer copy than other formats.

- **Structure**: Portrait or team photo, 2-3 short paragraphs, product secondary
- **Copy slot**: The specific moment or frustration that started it — specificity is the credibility
- **Consumer example**: "We spent 2 years and 47 batches getting this right. Here's why."
- **Software example**: "We were the customer. The tool we needed didn't exist, so we built it."
- **Source it from**: The real story

### 14. Grid Static (Multi-SKU / Bundle)

A tidy grid of your product line, a bundle, or a collection — one clean frame, multiple SKUs. Optional "shop the set" line.

- **Structure**: 4–9 product tiles on a neutral ground, consistent lighting/crop, small logo + optional bundle price
- **Copy slot**: Minimal — a collection name or a "build your bundle" line; the products do the talking
- **Consumer example**: A 3×3 grid of every flavor with a "Try the whole lineup" bundle price
- **Software example**: A grid of the plan's included tools/integrations — "one subscription, all of it"
- **Source it from**: Which SKUs/bundles reviews and comments cluster around; lead with the requested combinations

### 15. Callout

Product hero with 3–5 short labels pointing at specific parts — the "what makes this different" annotated directly on the image.

- **Structure**: Center product, leader lines to 3–5 labels, each label 2–5 words
- **Copy slot**: The attributes buyers actually ask about — not spec-sheet filler
- **Consumer example**: A shoe with callouts on the sole, the material, the weight
- **Software example**: A dashboard screenshot with callouts on the three features reviews cite most
- **Source it from**: The features/attributes that recur in reviews and ad comments

### 16. Mood Board (Apparel)

A curated collage — product, texture, setting, palette — assembled like a Pinterest board. Identity over information.

- **Structure**: 3–6 tiles mixing product shots, fabric/texture, and aspirational scene; cohesive palette
- **Copy slot**: A short identity line at most ("Quiet luxury, everyday.")
- **Consumer example**: A capsule wardrobe laid out with the season's palette and a location shot
- **Software example**: Rarely applicable — use Lifestyle Hero instead unless the brand sells an aesthetic
- **Source it from**: Winning ads' visual language; identity/aesthetic words in reviews

### 17. Educational Infographic

A single frame that *teaches* something true — a mechanism, a comparison, a "how it works" — useful even to someone who never buys.

- **Structure**: A diagram, cycle, or labeled cross-section; your logo visible
- **Copy slot**: One genuine, checkable teaching point — never a fabricated stat or mechanism
- **Consumer example**: "How [ingredient] actually gets absorbed" as a simple three-step diagram
- **Software example**: A "before vs. after your stack" workflow map showing where the tool slots in
- **Compliance note**: Educational framing raises the bar on truth — every claim in the graphic must be substantiatable
- **Source it from**: The mechanism questions in comments ("but how does it work?") and documented product facts

### 18. Challenging Your Beliefs

Leads with a contrarian statement that names a limiting belief the persona holds, then flips it. Confrontational hook, resolved below.

- **Structure**: Bold belief-statement up top, the flip below, product as the proof
- **Copy slot**: The belief in the customer's words, then the fact that corrects it. State the fact directly
- **Consumer example**: "You don't have to like shakes to get your protein. Ours is a gummy."
- **Software example**: "You probably check the same three numbers every day. [Product] sends them to you each morning."
- **Source it from**: Objections and misconceptions surfaced in comments and reviews

### 19. Ugly / Handwriting / Post-it

Deliberately low-polish — handwritten note, sticky note, or plain-text-on-a-photo. Quick to make, and good for testing a message before paying for design.

- **Structure**: One scrappy element (post-it, marker note) over product or plain ground, logo visible
- **Copy slot**: A blunt line from the brand: the offer or the reason, in plain words
- **Consumer example**: A post-it reading "40% off ends tonight. Don't forget." stuck on the product, only if the sale really ends tonight
- **Software example**: A sticky note reading "Free until March. No card."
- **Source it from**: The offer itself

### 20. Important Update

An announcement card: "IMPORTANT UPDATE:" over plain text that states a real change (price, availability, a new market, a new plan).

- **Structure**: Solid background, "Important update" label, 3-4 short lines, one highlighted number or name, logo at the bottom
- **Copy slot**: One real change with its specifics (the new price, the date, who qualifies)
- **Consumer example**: "Important update: [product] now ships to Canada. Starting at $24."
- **Software example**: "Important update: SSO is now on every plan, including Starter."
- **Compliance note**: Never style it as a message from a platform, regulator, or the buyer's bank or employer
- **Source it from**: Real product, pricing, or availability changes, from the changelog

### 21. Reassurance List ("Stop Thinking Something Is Wrong With You")

Tells the reader to stop blaming themselves, then lists the specific experiences that are normal, then the product as the way to handle them.

- **Structure**: Bold "Stop thinking..." headline, 3-4 bullets of specific experiences, one line naming the product
- **Copy slot**: The experiences in the customer's exact words, each one specific enough to feel seen
- **Consumer example**: "Stop thinking you're bad with money. Missing a bill when you have 14 due dates a month isn't a character flaw..."
- **Software example**: "Stop thinking you're bad at email. Losing threads at 200 messages a day isn't a skills problem..."
- **Compliance note**: In health, don't diagnose, don't tell people to ignore symptoms, and keep Meta's rule against implying negative self-perception in mind
- **Source it from**: Reviews and forum posts where customers describe what they thought was wrong with them

### 22. Simple Guarantee

The guarantee is the headline, for buyers who doubt it will work: "If you don't love it in 60 days, we'll buy your bottle back."

- **Structure**: Guarantee as the headline, one line on why it's safe to try, product shot, a link to the full terms
- **Copy slot**: The real guarantee terms in plain words: the timeframe, the condition, what they get back
- **Consumer example**: "Sleep better in 30 nights, or it's free. No awkward questions."
- **Software example**: "Cut your close by 3 days in your first month, or we refund the year."
- **Compliance note**: State the conditions that apply; a guarantee in an ad is a promise the business must honor
- **Source it from**: The actual refund or guarantee policy. If there isn't one, don't use this template

### 23. With / Without

Two side-by-side states of the same person or task: with the old way and with you. Unlike Before / After, nothing has to change over time.

- **Structure**: Split frame, contrasting color per side, "With [old way]" vs. "With [you]", 2-3 outcome lines under each
- **Copy slot**: The same outcome measured both ways (applications sent, hours spent, steps taken)
- **Consumer example**: "With a regular scale: one number. With [product]: muscle, fat, and water trends."
- **Software example**: "With spreadsheets: 6 hours a week. With [product]: 10 minutes."
- **Compliance note**: If you name a competitor, follow the Competitor Callout rules
- **Source it from**: Switching stories in reviews; your own measured benchmarks

### 24. Venn Diagram

Two or three circles for the things the buyer wants, with the product in the overlap.

- **Structure**: A one-line problem headline, 2-3 labeled circles, logo in the overlap, plain background
- **Copy slot**: Benefits buyers usually have to trade off against each other
- **Consumer example**: "Tastes good" / "Actually healthy" / "Under $2 a serving", with the product in the middle
- **Software example**: "Fast to set up" / "Powerful reporting" / "Priced per company, not per seat"
- **Source it from**: Reviews that say "the only one that..."; the trade-offs buyers mention in comparison posts

### 25. Stages (Progression Comic)

A 3-4 panel sequence showing how the buyer's situation progresses, ending with the product. The progression format as a static.

- **Structure**: "The 4 stages of [problem]" headline, numbered panels with one line each, a final panel or banner with the product
- **Copy slot**: Stages the buyer recognizes from their own experience, in their words
- **Consumer example**: "The 4 stages of meal prep: plan it, shop for it, cook it, give up by Wednesday"
- **Software example**: "The 4 stages of reporting: spreadsheets, more spreadsheets, a BI tool nobody opens, [product]"
- **Compliance note**: Don't promise medical outcomes in panel copy; panels are claims too
- **Source it from**: The order customers describe trying things in reviews ("first I tried X, then Y...")

### 26. Character Story ("This Is Mike")

A simple character (stick figure or plain illustration) with a three-line story: who they are, the problem, what they did. Ends with "Be like Mike." Always drawn, so nobody mistakes it for a real customer.

- **Structure**: "This is [name]." headline, short story in 3 lines, a simple drawing, "Be like [name]." closer
- **Copy slot**: A persona the buyer recognizes, with a specific routine and problem. It's an invented character, so don't give it a result a real customer didn't get, and never present it as a testimonial
- **Consumer example**: "This is Sam. Sam runs 3 times a week. Sam's shoes are from 2019. Sam bought new ones. Be like Sam."
- **Software example**: "This is Priya. Priya spent Fridays building reports. Priya automated them. Be like Priya."
- **Source it from**: Your ICP's most common profile and their most common fix

### 27. Signs Checklist

"7 signs your running shoes are worn out" or "Homeowners: notice these?" A self-diagnosis list the reader checks against themselves.

- **Structure**: "[N] signs..." headline, 4-9 short items (checkboxes or bullets), a supporting image, product or CTA last
- **Copy slot**: Signs in the buyer's words that are true for the problem, not a list built to make everyone qualify
- **Consumer example**: "5 signs your dog's food isn't agreeing with them"
- **Software example**: "6 signs your CRM data is costing you deals"
- **Compliance note**: In health, symptom lists can't imply a diagnosis or push people to self-treat; Meta restricts ads that assert personal health conditions ("Are you depressed?")
- **Source it from**: Reviews and support tickets describing what people noticed before buying

### 28. Exaggerated Visual

A striking, exaggerated image (a screaming knee, a giant product, a surreal scene) with a short, direct headline and a body of proof.

- **Structure**: One exaggerated image covering most of the frame, a 3-6 word headline, 1-2 proof lines, small product
- **Copy slot**: The pain or result the image exaggerates, stated literally
- **Consumer example**: An illustrated sofa sinking into the floor: "Still sitting on your college couch?"
- **Software example**: An inbox drawn as a collapsing tower: "500 unread by Tuesday?"
- **Compliance note**: Bodies and body parts trigger Meta's personal-health rules: no shaming, and no before/after body images for weight loss
- **Source it from**: The strongest pain metaphor customers use in reviews ("my knees scream," "my inbox is drowning me")

## Visual Styles (apply to any template)

A style changes how a template looks, not what it argues. Test the style and the template separately so you know which one moved results.

| Style | What it looks like | Pairs well with |
|---|---|---|
| **Dark mode text** | White text on black, no imagery | Founder Message, Reassurance List |
| **Retro computer screen** | Blue terminal or old monitor, monospace type | Reassurance List, Headline Statement |
| **Billboard** | The message drawn as a roadside billboard | Headline Statement, Us vs. Them |
| **Flyer** | A taped-up poster on a wall | Signs Checklist, Headline Statement |
| **Whiteboard** | Handwritten marker on a whiteboard | Us vs. Them, With / Without |
| **Handwritten sign** | The founder or a customer who agreed to it, holding a hand-lettered sign | Origin Story, Customer Quote |
| **Vintage print ad** | 1950s-60s illustrated ad with period type | Exaggerated Visual, Headline Statement |
| **Illustration** | Hand-drawn or children's-book style art | Character Story, Educational Infographic |
| **Retro app frame** | The design shown inside an old paint program or early phone screen | Ugly / Post-it, Founder Message |

**Rules for styles that borrow a real look:**
- **Keep frames obviously decorative.** An ad that looks like an operating-system alert, a notification, or a working button misleads people and breaks Meta's rules. Put the call to action in the ad's real button.
- **Vintage styles** invite tabloid claims ("doctors stunned"). Keep the claims to what you can back up.
- **Clear the rights** to any photo, character, or meme image before using it in an ad.

---

## Per-Concept Output Format

```markdown
## Concept [N]: [Template Name]

**Headline**: [the headline copy]
**Body**: [supporting copy, if the template uses it]
**Visual**: [layout description specific enough for a designer to build from]
**Grounded in**: [which review / past ad / comment / product fact, quoted or named]
**Needs**: [permission, photo, or fact still missing]
```

For a batch, add an `INDEX.md` listing every concept with its template and source, so the reviewer can scan them quickly.

## Choosing a Batch

Make as many concepts as there is real material for. A small account learns more from three to five clearly different ads than from fifty similar ones, because each needs enough budget to show a result. When some templates keep winning for this brand, lean toward them, and keep trying a few others.
