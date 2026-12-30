# Failed-Payment Playbook

How to prevent failed payments, retry them, and tell customers about them. This process is often called dunning.

## Contents

- [Timeline](#timeline)
- [Prevent failures](#prevent-failures)
- [Retries](#retries)
- [Messages](#messages)
- [Grace period and ending](#grace-period-and-ending)
- [Provider notes](#provider-notes)
- [Measuring](#measuring)

## Timeline

An example, not a standard. Set it from your billing terms and how often you charge.

```
Before renewal   Notice with the date and amount, where due
Day 0            Payment fails → message 1, retries begin
Day 3            Message 2 if still unpaid
Day 7            Message 3, with the date access changes
Day 14           Retries end → pause the account, message 4
```

Stop the sequence as soon as the payment succeeds or the customer cancels.

## Prevent failures

- **Card updaters.** Card networks can pass new card details to businesses when a card is replaced. Whether it works depends on your payment provider, the network, and the bank that issued the card. Check that your provider has it on.
- **Expiry reminders.** One message before the last charge the card can cover is usually enough. Skip it if the provider has already updated the card.
- **Easy updates.** Link to a secure page run by you or your payment provider. Never ask for card details by email, text, or phone message.
- **Another way to pay.** Offer bank debit or a backup method where people want one. Charge a backup method only if they agreed to that.
- **Renewal notices.** Send the date, amount, and cancel link ahead of annual renewals and trial endings. Some places require this. See [the rules table](cancel-flow-patterns.md#rules-by-place).

## Retries

What to do depends on why the payment failed:

| Reason | What to do |
|--------|------------|
| Temporary: not enough funds, bank or network error | Retry on a schedule |
| Card reported lost or stolen, wrong number, authorization withdrawn | Don't retry. Ask for a new payment method |
| Bank wants the customer to authenticate | Send them a link to approve the payment |
| Expired card | Ask for a new card. The card updater may fix it first |
| Vague decline | Retry a limited number of times, and suggest the customer contact their bank |

Use the provider's automatic retries if it has them, because it can see more than you can. If you schedule your own, space them out over days, and check your provider's and the card networks' limits. A withdrawn authorization means the customer said no, so stop, and treat it as a possible cancellation.

## Messages

Templates to adapt. **Confirm every date, amount, and consequence against your billing policy.** Delete any line that isn't true for you.

### 1. Payment failed (day 0)

```
Subject: Your [Product] payment didn't go through

Hi [Name],

We couldn't charge your card ending in [1234] for [Product] ($[amount]).

[Update payment method]

Nothing has changed with your account. We'll try again on [date].

If you'd rather not continue, you can cancel here: [link].

Questions? Reply to this email.

[Product]
```

### 2. Reminder (day 3)

```
Subject: Reminder: your [Product] payment is still due

Hi [Name],

Your $[amount] payment for [Product] still hasn't gone through.

[Update payment method]

Your account stays open until [date]. To cancel instead: [link].

[Product]
```

### 3. Before access changes (day 7)

```
Subject: Your [Product] account will be paused on [date]

Hi [Name],

We've tried your card ending in [1234] several times without success.

If we don't receive $[amount] by [date], we'll pause your account.
While it's paused: [what stops working]. Your data: [what happens to it].

[Update payment method]   [Cancel instead]

[Product]
```

### 4. Account paused (day 14)

```
Subject: Your [Product] account is paused

Hi [Name],

We couldn't collect your payment, so your account is paused.
We won't try your card again.

- Restart: [link]. You'd pay $[amount] today and then $[amount] a [month].
- Export or delete your data: [link], until [date].
- You owe: [nothing / $X for (period)].

[Product]
```

### Writing them

- Say "the payment didn't go through," not "you failed to pay." Often it's the bank.
- Use a subject that says what it is. No "FINAL NOTICE" on a first reminder.
- Keep promotion out. These are account messages.
- Send from an address people recognize and can reply to. Failed-payment emails look like phishing, so give the last four digits of the card and say they can sign in directly instead of clicking.
- For texts, get consent for that use and check the rules where your customers are.

### In the product

A banner while the payment is overdue: "Your $29 payment didn't go through. [Update payment] [Dismiss]." For team accounts, show it to the billing contact, not everyone. Don't block people from exporting their work or cancelling.

## Grace period and ending

- **Choose the access level on purpose.** Full access is simplest. View-only is a middle step. Cutting people off at the first failure affects many whose bank made an error.
- **Consider what a cutoff does.** For anything people rely on for health, safety, or their livelihood, allow longer and offer to talk.
- **Decide the end state in advance:** pause, cancel, or move to a free tier. Don't let unpaid invoices pile up for a service nobody is using.
- **Don't delete data without warning.** Give the date, and a way to export.
- **Services already delivered** are different. For B2B invoices, send statements and contact the accounts team. Don't send debts to collection without checking the rules that apply.

## Provider notes

Checked December 2026. Settings change, so confirm them in the provider's documentation.

### Stripe

From Stripe's pages on [retries](https://docs.stripe.com/billing/revenue-recovery/smart-retries) and [cards](https://docs.stripe.com/payments/cards/overview#automatic-card-updates):

- Smart Retries is on by default for new accounts, with up to 8 retries within 2 weeks. The window can be 1, 2, or 3 weeks, or 1 or 2 months. A custom schedule allows up to 3 retries.
- After certain hard declines, including `lost_card`, `stolen_card`, `incorrect_number`, `revocation_of_authorization`, and `authentication_required`, the payment isn't tried again until there's a new payment method.
- After the last retry, you choose what happens: cancel the subscription, mark it unpaid, leave it past due, or pause it if eligible.
- Saved cards are updated automatically where the bank takes part. That's widely supported in the US and varies elsewhere. You can't tell which cards are covered.
- `invoice.payment_failed` reports each failure and `invoice.paid` reports success. `payment_method.automatically_updated` reports a card updated by the network.
- When the customer adds a new card, update the payment method the subscription actually uses, or retries keep going to the old one.

### Paddle

From Paddle's pages on [failed payments](https://developer.paddle.com/webhooks/transactions/transaction-payment-failed/) and [cancellation](https://developer.paddle.com/webhooks/subscriptions/subscription-canceled/):

- `transaction.payment_failed` reports a failed attempt, which may be a one-off purchase and not a renewal.
- `subscription.past_due` follows when a renewal fails.
- `subscription.canceled` fires when the cancellation takes effect. If it's scheduled for the next billing date, `subscription.updated` comes first, so keep access on until then.

### Any other provider

Find out: whether retries are automatic, how many and for how long, which declines it won't retry, whether a card updater is on and what it costs, whether it sends the emails, and what happens after the last retry.

## Measuring

| Metric | Formula |
|--------|---------|
| Failure rate | Renewals that failed ÷ renewals attempted |
| Recovery rate | Failed payments later collected ÷ failed payments |
| Recovery by reason | The same, for each decline type |
| Time to recovery | Days from failure to success |
| Lost to failed payments | Customers and revenue closed unpaid |
| Cancelled from a payment message | People telling you they meant to leave |

Give each group of failures the full retry window before counting it. Compare with your own baseline, not published recovery rates, which define failure in different ways.

**Is a paid recovery tool worth it?** Compare the *extra* amount recovered, not the total. Say $10,000 in payments fails each month. You recover $6,000 today and $6,800 in a trial of the tool. The gain is $800 a month, before its fee and your margin.
