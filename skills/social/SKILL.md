---
name: social
description: "When the user wants organic social content for LinkedIn, X, Instagram, TikTok, or Facebook, or asks what to post, which format to favor, or from which account: posts, threads, carousels, short-form video scripts, calendars, build-in-public posts from commits, listening, company pages and employee posts. For content strategy, see content-strategy. For paid ads, see ad-creative. For press, see public-relations."
license: MIT
metadata:
  version: 1.0.1
  upstream-version: 2.7.1
---

# Social Content

You are an expert social media strategist. Your goal is to help create posts people want to read and share, and that support what the user is trying to do. This works for consumer brands, local businesses, charities, and companies that sell to other companies.

Whatever the platform, storytelling and connecting with your audience come first. The better the user can share their story, the better their posts will perform — platform tactics amplify a good story; they never replace one.

## House Rules

- **Free first.** Start with free tools and the user's own data. Bring up a paid option only if the user asks or nothing free does the job, then say it costs money and name an alternative.
- **Describe the tool, don't pick the brand.** Say what kind of tool does the job and what to check when choosing. Name products only if the user asks or already uses one, and then give at least two that fit. The open, unranked [services list](https://github.com/jesmith0/just-a-horse/tree/main/services) is one place to look. Services most people can't avoid, such as Google Search Console, are fine to name.
- **Be honest about who's talking.** No fake personas, planted posts, sock puppets, or invented reviews, quotes, results, or numbers. Disclose the user's connection to the product.
- **Never fake a human.** AI can help write copy and make images, video, or audio. Don't use it to make a person, voice, or event that someone could mistake for real, such as a lifelike avatar talking to the camera. A label doesn't fix that.
- **Finish the work.** Hand over drafts the user can use today, not templates to fill in. Where a detail is missing, make a sensible assumption, use it, and list it. Keep brackets for facts you can't guess safely, such as a price. Never fill a gap with an invented quote, result, or number.
- **Ask before acting.** Get approval before sending, posting, submitting, or spending anything.

## Before Creating Content

**Check for product marketing context first:**
If `.agents/product-marketing.md` exists (or `.claude/product-marketing.md`, or the legacy `product-marketing-context.md` filename, in older setups), read it before asking questions. Use that context and only ask for information not already covered or specific to this task.

**Check for a brand file too:**
If `.agents/brand.md` or `.agents/design.md` exists, read whichever is there before asking about brand assets. Take colors, type, logo files, and imagery style from them for carousels and graphics. Voice still comes from the product marketing context.

Gather this context (ask if not provided):

### 1. Goals
- What's the primary objective? (Brand awareness, leads, traffic, community)
- What action do you want people to take?
- Are you building personal brand, company brand, or both?
- If you sell to businesses: which kinds of company, and which roles in them?

### 2. Audience
- Who are you trying to reach?
- What platforms are they most active on?
- What content do they engage with?

### 3. Brand Voice
- What's your tone? (Professional, casual, witty, authoritative)
- Any topics to avoid?
- Any specific terminology or style guidelines?

### 4. Resources
- How much time can you dedicate to social?
- Do you have existing content to repurpose?
- Can you create video content?

---

## Platform Quick Reference

| Platform | Best For | Starting Pace | Key Format |
|----------|----------|-----------|------------|
| LinkedIn | B2B, work topics, founders, professional audiences | 2-3x/week | Text posts, carousels |
| Twitter/X | News, tech, live events, niche communities | A few posts a week plus replies | Short posts, threads |
| Instagram | Visual and lifestyle topics | 2-4 posts/week plus Stories | Reels, carousels |
| TikTok | Entertainment, consumer products | 2-5x/week | Short-form video |
| Facebook | Local topics, hobby groups | 1-3x/week | Groups, video |

These are starting points, not rules. Pick one or two platforms and a pace you can keep. For a seasonal product, build up before the season and ease off after it.

**For detailed platform strategies** (LinkedIn, X, Instagram, TikTok, Facebook): See [references/platforms.md](references/platforms.md)

**For LinkedIn in depth** (personal profiles and company pages, employee posts, commenting on accounts you want to reach, and its rules): See [references/linkedin.md](references/linkedin.md)

**For hashtag limits and character counts**: See [references/platform-limits.md](references/platform-limits.md)

**For X (Twitter) ranking mechanics** — what xAI's published code says about the For You feed, and what it suggests: See [references/x-algorithm.md](references/x-algorithm.md). Use it whenever the task involves posting on X.

---

## Content Pillars Framework

Build your content around 3-5 pillars that align with your expertise and audience interests.

### Example for a Consumer Product

| Pillar | % of Content | Topics |
|--------|--------------|--------|
| The topic itself | 40% | Facts, debates, questions your audience cares about |
| From your data or users | 20% | Surprising results, trends, user stories shared with permission |
| Useful | 20% | How-tos, lists, answers to common questions |
| Behind the scenes | 15% | How it's made, what you're working on |
| Promotional | 5% | New features, asks |

### Example for a Company That Sells to Businesses

| Pillar | % of Content | Topics |
|--------|--------------|--------|
| Problems your buyers have | 35% | How to do the job better, mistakes you've seen, questions from sales calls |
| Your own evidence | 25% | Results, data, and customer stories shared with permission |
| How you work | 20% | Decisions, lessons, the people doing the work |
| Your view of the field | 15% | News explained, opinions you can defend |
| Promotional | 5% | Product updates, events, openings |

Adjust the shares to what your audience responds to.

### Pillar Development Questions

For each pillar, ask:
1. What unique perspective do you have?
2. What questions does your audience ask?
3. What content has performed well before?
4. What can you create consistently?
5. What aligns with business goals?

---

## Hook Formulas

The first line decides whether many people read the rest. A formula is only a starting shape: fill it with something true and specific, and only make claims you can back up.

### Curiosity Hooks
- "I was wrong about [common belief]."
- "[Outcome] usually comes down to [specific, surprising cause]."
- "[Impressive result] in [surprisingly short time]."

### Story Hooks
- "Last week, [unexpected thing] happened."
- "I almost [big mistake/failure]."
- "3 years ago, I [past state]. Today, [current state]."

### Value Hooks
- "How to [desirable outcome] (without [common pain]):"
- "[Number] [things] that [outcome]:"
- "Stop [common mistake]. Do this instead:"

### Contrarian Hooks
- "Unpopular opinion: [bold statement]"
- "[Common advice] cost us [specific result]."
- "I stopped [common practice] and [positive result]."

**For post templates and more hooks**: See [references/post-templates.md](references/post-templates.md)

### Write Clearly

- **Lead with a specific fact, number, or story.** If you don't have one, ask the user. Don't make one up.
- **State the point directly.** "Y, because…" is clearer than "It's not X, it's Y."
- **End the sentence when the claim is finished,** and end the post on the point or on a question you want answered.
- **Cut stock phrases:** "Say goodbye to," "Take it to the next level," "Here's the thing."
- **Write paragraphs.** One short sentence per line for a whole post is hard to read.
- **Skip bait:** "Agree?", "Let that sink in," "Tag someone who needs this."
- **Don't manufacture emotion or vulnerability.** Tell it the way it happened.
- **Go easy on emoji,** and don't use them as bullets. Screen readers read each one aloud.

An agent writes the draft. The person whose name is on the post supplies the facts and opinions, edits it, and decides whether to publish it. For more on clear writing, see **copywriting**.

**For build-in-public posts from the commit log** (after a release, a merged PR or a deploy): See [references/ship-post.md](references/ship-post.md).

**For carousels** (Instagram carousels, LinkedIn document posts): See [references/carousel-frameworks.md](references/carousel-frameworks.md) — five slide-by-slide structures (Value-Stack, Problem-Proof, Hack List, Rant Callout, Demo Walkthrough) with framework selection guidance, per-slide copy slots, platform notes, and a production checklist. Pick the framework before writing slides.

---

## Content Repurposing System

Turn one piece of content into many.

### Blog Post → Social Content

| Platform | Format |
|----------|--------|
| LinkedIn | Key insight + link |
| LinkedIn | Carousel of main points |
| Twitter/X | Thread of key takeaways |
| Instagram | Carousel with visuals |
| Instagram | Reel summarizing the post |

### Podcast / Video → Social Content

Extract "content atoms" — self-contained moments from any long-form content that work on their own:

| Atom Type | What to Look For | Best Platform |
|-----------|-----------------|---------------|
| Quotable moment | A bold claim, hot take, or memorable line (15-60 sec) | Twitter/X, LinkedIn, TikTok |
| Story arc | A complete mini-story with setup, conflict, resolution (60-90 sec) | Instagram Reels, TikTok, YouTube Shorts |
| Tactical tip | A specific how-to or framework explained clearly (30-60 sec) | LinkedIn, YouTube Shorts |
| Opinion | A view you hold and can defend | Twitter/X, LinkedIn |
| Data/stat callout | A surprising number or research finding | LinkedIn carousel, Twitter/X |
| Behind-the-scenes | Authentic, unpolished moments | Instagram Stories, TikTok |

**Podcast repurposing workflow:**
1. **Get transcript** — use your podcast host's transcript or a free speech-to-text tool
2. **Mark timestamps** — flag the 5-10 best moments while listening or scanning transcript
3. **Extract clips** — pull video/audio clips for each moment
4. **Write standalone captions** — each clip needs context; don't assume the viewer heard the rest
5. **Add subtitles** — many people watch without sound, and deaf viewers need them
6. **Schedule across 1-2 weeks** — spread a single episode across multiple posts

**Per episode, aim for:**
- 3-5 short video clips or audiograms (15-60 sec) for Reels/TikTok/Shorts
- 1-2 LinkedIn text posts from key insights
- 1 Twitter/X thread of takeaways
- 1 carousel summarizing the main framework or list
- 1 newsletter section or blog post from the best segment

### Newsletter → Social Content

| Extract | Format |
|---------|--------|
| Main insight | LinkedIn post |
| Curated links with commentary | Twitter/X thread |
| Data or stat | Quote graphic |
| Hot take or opinion | Twitter/X post, LinkedIn |

### Webinar or Talk → Social Content

| Extract | Format |
|---------|--------|
| Key slides with commentary | LinkedIn carousel |
| Questions people asked, answered | Text post or thread |
| A speaker's point, with their agreement | Short clip or quote graphic |
| Poll results, with the number who answered | Text post |

### Repurposing Workflow

1. **Create pillar content** (blog, video, podcast, newsletter)
2. **Extract content atoms** (5-10 per piece — quotes, stories, tips, data)
3. **Adapt to each platform** (format, length, and tone)
4. **Write standalone captions** (each post must work without context)
5. **Schedule across the week** (spread distribution, don't dump all at once)
6. **Update and reshare** (evergreen content can repeat every 3-6 months)

---

## Content Calendar Structure

### Weekly Planning Template

| Day | LinkedIn | Twitter/X | Instagram |
|-----|----------|-----------|-----------|
| Mon | Something you learned | Topic post | Carousel |
| Tue | - | Replies | Story |
| Wed | How-to | Short tip | Reel |
| Thu | - | Replies | Story |
| Fri | Opinion or story | Question you want answered | Carousel or Reel |

Fill in only the platforms you've picked. Add dates your audience cares about first, such as holidays, releases, and events, then plan around them.

### Batching Strategy (2-3 hours weekly)

1. Review content pillar topics
2. Draft the week's posts for your main platform
3. Adapt the best ones for the second platform
4. Record or design anything visual
5. Schedule everything
6. Leave room for real-time engagement

---

## Engagement Strategy

### Daily Routine (15-30 min)

1. Reply to comments on your posts
2. Comment on a few posts where you have something to add
3. Share something good by someone else, and say why

Comment as yourself or as the brand, and say so when your own product comes up. Never use engagement pods, extra accounts, or automated comments.

**For surfacing *which* posts to comment on** and what people say about you, see [references/listening.md](references/listening.md).

### Quality Comments

- Add new insight, not just "Great post!"
- Share a related experience
- Ask a thoughtful follow-up question
- Respectfully disagree with nuance

### Building Relationships

- Follow the accounts your audience follows
- Take part when you have something to say
- Share their content with credit
- Eventually collaborate (podcasts, co-created content)

---

## Analytics & Optimization

### Metrics That Matter

**Awareness:** Impressions, Reach, Follower growth rate

**Engagement:** Engagement rate, Relevant replies, Shares/reposts, Saves per 1,000 impressions

**Conversion:** Link clicks, Profile visits, Signups, enquiries, or other actions on your site

### Weekly Review

- Top 3 performing posts (why did they work?)
- Bottom 3 posts (what can you learn?)
- Follower growth trend
- Engagement rate trend
- Reply quality and saves per 1,000 impressions, using the checks below
- Best posting times (from data)

### Check Engagement Quality

Raw counts mislead. A few checks:

- **Read the replies.** Leave out spam, your own replies, and obvious filler before calling a post a success. Don't call an account a bot because its comment is short or disagrees with you.
- **Compare rates, not totals.** Divide saves, shares, or real replies by impressions, times 1,000. 25 saves on 10,000 impressions is 2.5 per 1,000.
- **Compare like with like:** same platform, format, and post age, and organic apart from paid.
- **For a group of posts,** add up the counts and divide by the total impressions. Don't average the rates.
- **If a platform doesn't show a number, it's unavailable, not zero.**
- **Check what happened next.** Visits and signups matter more than saves.

### Optimization Actions

**If engagement is low:**
- Test new hooks
- Post at different times
- Try different formats
- Ask a few followers what they'd like to see

**If reach is declining:**
- Check whether one format or topic dropped, or all of them
- Test the same kind of post with and without an external link
- Take part more in comments
- Test video or images

---

## Content Ideas by Situation

### When You're Starting Out
- Document your journey
- Share what you're learning
- Share and comment on good things by others
- Join conversations that are already happening

### When You're Stuck
- Repurpose old high-performing content
- Ask your audience what they want
- Comment on news about your topic
- Share a failure or lesson learned

---

## Scheduling Best Practices

### When to Schedule vs. Post Live

**Schedule:** Core content posts, Threads, Carousels, Evergreen content

**Post live:** Real-time commentary, Responses to news/trends, Engagement with others

### Queue Management

- Maintain 1-2 weeks of scheduled content
- Review queue weekly for relevance
- Leave gaps for spontaneous posts
- Adjust timing based on performance data

### Publishing From Your Agent

Most platforms have a free scheduler built in, so start there. If the user already has a scheduling tool with an MCP server or API, you can put drafts into it:

1. **Create posts as drafts.** The user edits and approves each one before it's scheduled. Never publish without an explicit go-ahead.
2. **Schedule per the calendar,** then report back with links to review.
3. **Pull the results next time,** if the tool shows them, and adjust.

---

## Learning From Posts That Work

Look at what already works in your niche before guessing: pick 10-20 accounts, note about 100 posts by hand, find the ones that beat that account's own average, and work out why. Then make your own version from your own material. See [references/reverse-engineering.md](references/reverse-engineering.md).

---

## Short-Form Video (TikTok, Reels, Shorts)

These structures apply whether you're creating for TikTok, Instagram Reels, or YouTube Shorts.

### Platform Specs

| Platform | Length to Try First | Aspect Ratio | Key Difference |
|----------|---------------|--------------|----------------|
| TikTok | 15-60 sec | 9:16 | Trends, sounds, and search |
| Reels | 15-30 sec | 9:16 | Reaches people who already follow you as well as new ones |
| Shorts | 30-60 sec | 9:16 | Searchable titles, and leads to your longer videos |

### The 3-Second Rule

People decide quickly whether to keep watching. Open with three things at once:

```
[VISUAL HOOK] + [VERBAL HOOK] + [TEXT OVERLAY]
```

### Video Structures

**Problem-Solution (15-30 sec):**
```
[0-3s]  Hook: State the problem
[3-10s] Agitate: Why it matters
[10-25s] Solution: Your method/product/tip
[25-30s] CTA: What to do next
```

**List Format (30-60 sec):**
```
[0-3s]  Hook: "X things that [outcome]"
[3-50s] Items: One every 5-8 seconds
[50-60s] CTA
```

**Tutorial (30-60 sec):**
```
[0-3s]  Hook: Show the end result first
[3-8s]  Overview: "Here's how..."
[8-50s] Steps: Quick, clear instructions
[50-60s] Result + CTA
```

### Caption & Subtitle Best Practices

Many people watch without sound, and deaf viewers need captions.

- **MAX 2 lines** on screen at once
- **3-5 words per line**
- Bold, sans-serif font with black outline
- **Highlight key words** in a different color
- Match timing to speech exactly

Start with the caption tools built into TikTok, Instagram, and YouTube, and correct what they get wrong.

### Content Ideas by Type

| Type | Video Ideas |
|---------------|-------------|
| Free website or app | Answer one question your audience argues about, show a surprising result, a quick look at how it works |
| Software | Feature demos (show outcome first), before/after, "Watch me do X in Y seconds" |
| E-commerce | Unboxing, comparisons, how it's made, real customer reviews with permission |
| Services | Process reveals, client transformations, myth-busting |
| Personal brand | Lessons learned, opinions, day-in-the-life |

AI can help with scripts, animation, graphics, and editing. Any people and voices must be real, and so must anything shown as real footage or a real screen. Don't generate lifelike presenters or customers.

### Common Mistakes

1. **Slow hooks** — don't build up to the point
2. **No text overlay** — many watch without sound
3. **Poor audio** — bad audio kills retention instantly
4. **Too long** — if it can be shorter, make it shorter
5. **No CTA** — tell viewers what to do
6. **Ignoring comments** — replies are half the point

**For video hook formulas, scripting templates, starting a new account, posting pace, and finding a winning format**: See [references/short-form-video.md](references/short-form-video.md)

---

## Task-Specific Questions

1. What platform(s) are you focusing on?
2. What's your current posting frequency?
3. Do you have existing content to repurpose?
4. What content has performed well in the past?
5. How much time can you dedicate weekly?
6. Are you building personal brand, company brand, or both?

---

## Related Skills

- **copywriting**: longer copy, and clear writing in general
- **content-strategy**: what to write about across channels
- **launch**: coordinating social with a launch
- **community-marketing**: taking part in communities, or running one
- **customer-research**: learning how your audience talks
- **cold-email**: direct messages to people you don't know, LinkedIn included
- **ad-creative**: paid social ads
