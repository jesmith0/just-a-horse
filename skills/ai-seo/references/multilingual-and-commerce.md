# Other Languages and AI Shopping

Two extensions of the core workflow that fail in predictable ways: translating an English plan into other markets, and spending time on AI shopping results for products they rarely show.

## Other languages and markets

The language of a query can change which sources get cited, so check rather than assume.

1. **Treat language and country as separate.** Spanish in Mexico, Spanish in Spain, and English in Mexico are three setups.
2. **Build prompts from native-language demand.** Use local search terms and native speakers. Don't translate the English list word for word; category names, units, holidays, and references differ.
3. **Run each prompt on each engine** and classify the cited sources with the table in [citations-vs-recommendations.md](citations-vs-recommendations.md#reading-the-citation-mix-before-picking-channels).
4. **Find the local sources.** Note which local publishers, directories, and communities recur. Don't assume Reddit or a global publisher matters everywhere.
5. **Check local facts:** price and currency, availability, dates, and policies.
6. **Separate two gaps.** A translation gap means the page exists but not in this language. An information gap means the fact doesn't exist anywhere locally.
7. **Have a fluent speaker review every page** before it's published, and decide who keeps it current.

For hreflang and other technical setup, see **seo-audit**.

## AI shopping results

Assistants and Google's AI features can show product results. They suit some offerings far better than others:

| Offering | Typical fit |
|---|---|
| Shippable consumer product | Worth auditing in full |
| Local-only offerings | Focus on Google Business Profile |
| Apps, digital products, services, free websites | Usually weak; work on ordinary AI answers instead |

Test with repeated, realistic prompts before spending time on it. Results vary between runs, so one carousel is not a ranking. Check each platform's current merchant and feed requirements in its own documentation.

### Product data checklist

- Title, description, brand, and identifiers (GTIN, MPN)
- Category, attributes, variants, sizes, and colors
- Images
- Price, currency, sale status, and availability, with how fast changes propagate
- Shipping and returns
- Reviews and ratings from real customers

Compare the feed, product page, structured data, and marketplace listings for conflicts. Fix wrong data before any editorial work.

Never fabricate reviews, ratings, availability, or discounts.
