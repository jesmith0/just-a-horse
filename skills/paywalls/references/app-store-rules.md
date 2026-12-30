# App Store and Google Play Subscription Rules

Checked December 2026 against the linked pages. Fees and outside-payment rules are still changing, and this isn't legal advice. Read the current terms for each country before you launch or build a forecast.

## What the purchase screen must show

| | Apple | Google Play |
|---|---|---|
| **Price** | The full renewal price, clear and prominent. The billed amount must be the most prominent price | Cost and billing frequency, with nothing extra to tap. A yearly plan can't lead with its monthly cost |
| **What they get** | Name, length, and what's included | Accurate benefits, and whether a subscription is needed to use the app |
| **Trial** | How long it lasts, and the price afterward | Length, when it becomes paid, the cost, and how to cancel |
| **Renewal** | Explain that it renews until cancelled | State the automatic renewal terms |
| **Existing customers** | A way to sign in or restore purchases | Access should follow the account |
| **Close** | Make it easy | A missing or hard-to-see dismiss button is a listed violation |
| **Language** | Price in local currency | Language and currency fully localized |
| **Links** | Terms of Use and Privacy Policy, in the app and the listing | A way to manage or cancel, in account settings |

Sources: [Apple's subscription guide](https://developer.apple.com/app-store/subscriptions/), [App Review Guidelines 3.1](https://developer.apple.com/app-store/review/guidelines/#payments), and [Google's subscription policy](https://support.google.com/googleplay/android-developer/answer/9900533). Three entries are advice, not quoted requirements: Apple's renewal line and close button, and Google account access.

Other points:

- Both stores want continuing value from a subscription. Apple's shortest period is seven days.
- If an app moves to subscriptions, Apple says people keep the main features they've already paid for.
- Apple requires a restore option for purchases that can be restored.
- Don't name a plan "Free Trial" if it renews at a price. Google lists that as a violation.
- From January 27, 2027, Google also requires clear terms for ongoing eligibility discounts, such as student plans: who qualifies, how it's checked, and the price afterward.
- Apple tells customers to cancel a trial [at least 24 hours before it ends](https://support.apple.com/en-us/118428). Say so on the screen or in the reminder.

## What has to use the store's payment system

By default, digital features and content sold in the app do. Main exceptions:

- **Physical goods and real-world services,** such as a haircut, gym membership, or delivery, use ordinary payment methods.
- **Apple:** live one-to-one services, such as tutoring, can use other methods. One-to-many sessions can't. There are also rules for reading, listening, and viewing apps, and for tools sold directly to organizations.
- **Donations:** Apple lets [approved nonprofits](https://developer.apple.com/app-store/review/guidelines/#acceptable) collect them in the app, with Apple Pay support and a statement of how the money is used. Others must collect outside the app. Google says its billing system must not be used for [tax-exempt donations](https://support.google.com/googleplay/android-developer/answer/9858738).

## Apple's fees and outside payments

| Place | Store payment | Outside payment |
|---|---|---|
| **Most countries** | 30% in a subscriber's first year, then 15%. 15% throughout in the [Small Business Program](https://developer.apple.com/app-store/small-business-program/), for up to $1 million a year in proceeds | Links aren't allowed, apart from regional and app-type exceptions |
| **United States** | Same as above | Buttons and links to other ways to pay are allowed without a special entitlement. See below |
| **[EU](https://developer.apple.com/support/payment-options-on-the-app-store-in-the-eu/),** from October 1, 2026 | 26%. 15% for small businesses and after a subscriber's first year | In the app: 20%, or 10% at the reduced rate. By link: 15% or 10% on sales within 7 days |
| **[Japan](https://developer.apple.com/support/app-distribution-in-japan/)** | 21% plus a 5% payment fee. 10% plus 5% at the reduced rate | In the app: 21% or 10%. By link: 15% or 10% on sales within 7 days |

In the EU, your choice of payment options is fixed for 12 months, and special screens and child safety rules apply. In Japan, Apple's own option has to be offered alongside.

**US link fees are in court.** Apple was [collecting nothing on them and had proposed 15%, 10%, and 5%](https://www.macrumors.com/2026/08/13/app-store-fees-apple-link-outs/) as of August 2026. No ruling setting a fee had turned up by late December 2026. The US Supreme Court is due to hear [a related appeal](https://www.scotusblog.com/cases/apple-inc-v-epic-games-inc-2/) on January 11, 2027. Work out your numbers with a fee as well as without, and allow for card fees, tax handling, and buyers lost to the extra step.

## Google Play's fees and outside payments

[New fees](https://support.google.com/googleplay/android-developer/answer/16954621) are arriving by region:

| Start date | Where |
|---|---|
| June 30, 2026 | US, UK, European Economic Area |
| September 30, 2026 | Australia, Japan |
| December 31, 2026 | South Korea, Türkiye, South Africa |
| September 30, 2027 | Everywhere else |

- **After the change:** 10% on auto-renewing subscriptions, plus a billing fee if Google's payment system is used. That fee is 5% in the US, UK, and EEA. Check Play Console for other places.
- **Before it:** [15% on auto-renewing subscriptions](https://support.google.com/googleplay/android-developer/answer/112622).
- **Other sales,** such as one-time purchases, have different rates.

The 10% still applies when someone pays by an alternative system or a web link. You have to enroll and report those sales. In the US, [reporting and fees for these programs](https://support.google.com/googleplay/android-developer/answer/15582165) began on October 1, 2026.

## Before submitting

- [ ] The billed amount is the largest price on every plan
- [ ] The trial end, first charge, and renewal are readable without scrolling or tapping
- [ ] The close button is visible at once
- [ ] Restore works on a new device
- [ ] Terms, Privacy, and Manage Subscription links work
- [ ] Prices match the store's own purchase sheet in each country
- [ ] The store listing says what needs a purchase
