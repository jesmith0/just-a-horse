# Publications, Memberships, and Donations

For news sites, newsletters, podcasts, course sites, clubs, and charities.

## Choose how much is open

| Approach | How it works | Watch for |
|---|---|---|
| **Meter** | A set number of free articles a month | People don't know the count unless you tell them |
| **Preview** | Everyone sees the opening of each piece | The opening has to be useful, not a teaser |
| **Some free, some paid** | Mark which is which | Label paid pieces before people click |
| **Free account** | Sign in to keep reading | Say it's free, and what email you'll send. Joining isn't consent to marketing |
| **All paid** | Members only | Offer a sample issue or a few open pieces |
| **All free, with support** | Ask for contributions | Needs a clear reason and a steady reminder |

## The screen

> **You've read your 5 free articles this month**
> Subscribe to keep reading, or come back on June 1.
> $6 a month, or $60 a year. Renews until you cancel, online at any time.
> [Subscribe] [Sign in] [Back to the homepage]

- Tell people how many free articles are left before the last one.
- Put "Sign in" where subscribers can find it. Many people who meet the wall have already paid.
- Mention student, library, gift, or low-income access if you have it.
- Show the price after an introductory offer as clearly as the offer.

## Google Search

Checked December 2026 against Google's pages.

- **Mark paywalled sections.** Add `isAccessibleForFree: false` to the page's structured data and point `cssSelector` at the class that wraps the paid part. This helps Google tell a paywall from [cloaking](https://developers.google.com/search/docs/essentials/spam-policies), which is showing search engines something different to mislead people. See [Google's instructions](https://developers.google.com/search/docs/appearance/structured-data/paywalled-content), and **schema** for the format.
- **Let Googlebot read the full text** if you want it indexed, and check with the URL Inspection tool.
- **Limit previews in search and AI results** with `data-nosnippet` or `max-snippet`.
- **Don't send the hidden text to the browser** if it has to stay private. A script that only covers it can be bypassed.
- **Meter by month.** Google [suggests monthly over daily](https://developers.google.com/search/docs/appearance/flexible-sampling). It expects 6 to 10 free articles a month to suit most daily news publishers, and suggests starting with 10. A small weekly publication may need another number.

```json
{
  "@context": "https://schema.org",
  "@type": "NewsArticle",
  "headline": "Council votes on the harbor plan",
  "isAccessibleForFree": false,
  "hasPart": {
    "@type": "WebPageElement",
    "isAccessibleForFree": false,
    "cssSelector": ".paywall"
  }
}
```

## Asking for support instead

This suits charities, community radio, open source projects, and creators who want everything to stay free.

> **This guide is free because members pay for it**
> 412 people give an average of $5 a month. It covers hosting and one part-time editor.
> [Give $5 a month] [Give once] [Close]

- Use real numbers, and say what the money pays for. Don't claim an emergency that isn't one.
- Offer one-time and monthly giving equally. Don't preselect monthly, a high amount, or an added fee or tip.
- Say when a monthly gift renews and how to stop it, as you would for a subscription.
- Ask after someone has read or used something. Accept a close, and wait weeks before asking again.
- Say whether gifts are tax-deductible only if you know they are.
- Many places have fundraising registration rules. Check the ones where you ask. In mobile apps, [store rules](app-store-rules.md#what-has-to-use-the-stores-payment-system) apply too.

## Memberships and clubs

Say what's included, what costs extra, any minimum term, and what happens to bookings or credits after someone leaves.
