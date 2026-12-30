# Shop Platforms

The order record is the truth. Every number in an ad platform should be explainable against it. Checked December 2026 unless noted.

## Rules for Every Shop

- **One sender per platform,** or two that share an order ID. A shop app plus a hand-pasted pixel is the usual cause of doubled sales.
- **Decide what "value" means.** With or without tax and shipping, in which currency, the same for every platform.
- **Use the product IDs in your feed.** If the tag sends a variant ID and the feed uses the parent, product ads lose the link quietly.
- **Count paid orders.** Decide how to treat bank transfers, cash on delivery, and failed payments.
- **Handle refunds.** GA4 has a `refund` event, and Google Ads and Microsoft accept adjustments. Meta documents no equivalent. If you do nothing, judge ads on sales after refunds from your own records.
- **Apply consent at checkout too,** and save the choice with the order.

## Shopify

**Start with the free apps.** The Google & YouTube app can send ["Checkout completed" purchases](https://support.google.com/google-ads/answer/15496063) to Google Ads from the server and removes duplicates against its own tag. If you added a Google tag by hand, remove it. The Facebook & Instagram app does the same job for Meta. You no longer choose a sharing level there.

**Meta sharing changed on 11 November 2026.** Shopify [removed the Standard, Enhanced, and Maximum options](https://help.shopify.com/en/manual/promoting-marketing/analyze-marketing/meta-data-sharing) (read through search extracts, December 2026):

- Connecting a pixel now turns on both the pixel and server events by default. Server events include customers' names, locations, emails, and phone numbers, so cover this in the privacy notice and check that a declined banner stops it.
- Stores that had saved Standard, or had sharing off, stay without server events. Getting them means removing and reinstalling the sales channel, which can affect Facebook Shop, Instagram Shopping, and the catalog. Ask the owner first.
- Check what's really arriving in Meta Events Manager, under the dataset's Overview.

**A test order won't appear in Google Ads** unless it follows a click on your ad. Use the tag's own test tools and the shop's order record, then look for the first real sale from an ad. Google also asks you to accept its customer data terms before it will use customer details for matching.

**Custom pixels** cover other platforms: Settings > Customer events. Subscribe to the order event:

```javascript
analytics.subscribe('checkout_completed', (event) => {
  const checkout = event.data?.checkout;
  // Send value, currency, and order ID to your platform here
});
```

**Consent.** New custom pixels [need marketing and analytics permission](https://help.shopify.com/en/manual/promoting-marketing/pixels/custom-pixels/manage) by default. Leave that on. If you use another company's cookie banner, it has to pass the choice to Shopify or pixels may not run at all.

**Old methods that stopped working** ([Shopify's notice](https://shopify.dev/docs/apps/build/online-store/script-tag-deprecation)):

| Date | What stopped |
|---|---|
| 28 August 2025 | Script tags on the order status page, Plus stores |
| 26 August 2026 | The same for all other stores |
| 1 October 2026 | Apps can't add or change script tags |
| 1 March 2027 | Script tags stop running on the rest of the shop |

If sales tracking went quiet in late August 2026 while orders carried on, check this first. Many guides still teach the old method.

## WooCommerce

- **Use an order event, not the page.** `woocommerce_payment_complete` runs when a payment is accepted. Orders paid offline may never trigger it, so handle those by order status.
- **`woocommerce_thankyou` isn't proof of payment.** It runs when the page is shown, can run more than once, and some buyers never see it. If you use it, save a "tracked" note on the order and check it first.
- **Block and classic checkouts behave differently.** Older plugins and scripts may miss the block checkout. If tracking died after a checkout change, look here.
- **Caching** can serve old checkout pages. If tracking works only while you're logged in, suspect the cache.
- **Order hooks run on the server,** so they can't see the cookie banner. Store the choice with the order.

## Other Platforms

For Squarespace, Wix, BigCommerce, Etsy, ticketing sites, and donation pages, look for:

1. A built-in Google or Meta connection. Use it alone if it covers what you need.
2. A place to add code that runs only after an order.
3. A redirect back to your own thank-you page.
4. A webhook or an order export.

Marketplaces often allow none of these. Use the marketplace's own reports and ask customers how they found you.

If checkout happens on another company's site, a pixel there may fire but usually can't tell which ad brought the buyer. Say so in the report.

## Checking a Shop

1. List every sender: apps, custom pixels, theme code, Tag Manager, plugins, server integrations.
2. Place a small real order, with permission, and follow it through. Refund it after.
3. Compare a closed week: orders in the shop against purchases in each platform, using the same dates, time zone, and currency.
4. More purchases than orders means a duplicate. Fewer is expected, because of consent, blocking, and orders that didn't come from ads.
