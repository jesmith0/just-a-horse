# How X Ranks the For You Feed

What xAI's published code ([xai-org/x-algorithm](https://github.com/xai-org/x-algorithm)) says about ranking, read on 2026-12-29, and what it suggests for posting. The repo is updated often, sometimes weekly, so check its README before relying on a detail. Third-party guides based on older releases are often wrong: earlier versions left the weights out, and the August 2026 release added them.

## How a Post Gets Ranked

1. **Posts come from two places:** accounts the viewer follows, and posts found for them from accounts they don't follow.
2. **Filters remove posts before scoring:** older than 48 hours, already seen or served, matching a muted keyword, or from a blocked or muted account.
3. **A model predicts how likely this viewer is to take each action** on the post, based on their own history.
4. **The score is a weighted sum of those predictions.** Predicted negative actions subtract.
5. **Adjustments follow.** Each further post by the same author in a feed is reduced, posts from accounts the viewer doesn't follow are discounted, and authors with few impressions get a lift.

There's no single quality score, and the ranking is personal to each viewer.

## What Counts

| Prediction | In the published defaults on 2026-12-29 |
|---|---|
| Like, reply, repost, quote | Positive |
| Share, share by DM, share by copying the link | Positive, each scored separately |
| Follow the author | Positive |
| Opening the post, opening its link, clicking the quoted post, expanding a photo | Positive |
| Time spent reading | Positive |
| Clicking through to the profile | Weight is zero, though time spent on the profile counts a little |
| Not interested, mute, block, report | Negative |
| Scrolling straight past | Slightly negative |

**Don't turn the weights into exchange rates.** They multiply a predicted chance for one viewer, not a count of actions. The code's own comments give "one report cancels 468 likes" as an example of the mistake.

## What It Suggests

These are inferences from the structure above, not rules X has published.

1. **Write something a person would send to a friend.** Private sharing is scored on its own.
2. **Say what the post is about early.** Readers decide quickly, and scrolling past counts against it.
3. **Reply to people who reply to you.** Replies count, and conversations are the point.
4. **Space posts out.** Several at once compete with each other in the same person's feed.
5. **Quote with something to add** instead of only reposting.
6. **Skip anything that makes people hit "not interested."** Bait phrases also get caught by muted keywords.
7. **Include a link when it helps.** Opening a link is a positive prediction in this code. Test it on your own posts instead of assuming links are punished.
8. **Post timely things on time.** After 48 hours a post is out of this feed.

These apply to X only.
