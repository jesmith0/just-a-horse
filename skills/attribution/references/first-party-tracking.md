# Linking Visits to Customers

For people who run their own website or app and can make code changes. The aim is to know which channel a signup, booking, or order first came from. Most small businesses can skip this and ask customers instead.

This works with most product analytics tools. The code below is a pattern: `analytics` stands for your tool's own library, and the command names will differ, so match each one to its docs. If you're choosing a tool, check that it can start opted out, link an anonymous visitor to a customer, reset on logout, and delete a person's data.

## Consent and Limits

Linking someone's browsing to their name is personal data, whoever hosts the tool.

- **Ask first where the law requires it.** Consent is generally needed for this in the EU and UK. Check the rules where your customers are. Start tracking only after a yes, and stop when someone changes their mind.
- **If someone declines, don't link them.** Record the sale without a source, or use what they told you.
- **Never identify people who haven't told you who they are.** That rules out fingerprinting, tools that put names to anonymous visitors, and matching against bought lists.
- **Collect little:** first source, campaign, landing page, and dates. Set an end date for keeping it, and cover it in your privacy notice.
- **Leave out sensitive topics.** Don't tie pages about health, money trouble, or similar to a named person.

## How It Works

1. A visitor who agreed gets a random ID. The tool notes the first source it sees.
2. When they sign up or buy, your code tells the tool who they are. Most tools call this "identify".
3. The tool joins the earlier visits to that person.
4. You can now split customers by first source.

If every customer shows up as "direct", step 2 is probably missing.

## Set It Up

1. **Check what exists.** Many apps already do step 2 at signup. Look at a few recent customers before building anything.
2. **Start opted out,** and switch on from your consent banner:

```javascript
// Pattern only. Use your tool's own commands.
analytics.start({ key: 'YOUR_KEY', trackingOn: false });
// Call from the banner when the visitor accepts or declines analytics:
analytics.turnOn();
analytics.turnOff();
```

3. **Identify at the real moment,** such as a completed signup. Use your own internal customer ID rather than an email address:

```javascript
analytics.identify(customer.id);
```

4. **Reset on logout** with your tool's reset command, so people sharing a computer aren't merged.
5. **Clean up sources.** Leave payment pages, sign-in pages, and your own domains out of referrers, or they'll replace the real source.
6. **Test** one journey from a tagged link to a signup, once accepting and once declining.

If the marketing site and the app are on different subdomains, use the same project and check that a visit survives the move.

## Bookings and Payments on Another Site

If the last step happens on a booking or payment service:

1. When the visitor clicks through, and only if they agreed to tracking, pass the **random ID** in a field the service provides for your own reference.
2. The service sends that reference back in its webhook when the booking is made.
3. Your server records the booking against that ID.

Rules that matter:

- **Never pass an email, name, or customer ID** in the link. Once someone is identified, their current ID may be one of those. If you can't be sure an ID is still the anonymous one, send nothing.
- **Verify the webhook's signature.**
- **Never let analytics block the booking.** Record it first and send the analytics after.
- **Keep personal details out of logs.**
- **Expect gaps.** Links in emails and shared links won't carry an ID. Count how many bookings are linked, and report the share.

A missing link is a small gap. Joining two different people is a mistake that's hard to undo.

## Using It

- **First report:** customers by first source, next to what they said when asked.
- **Then add value:** revenue by first source, after refunds, over the same length of time for each group.
- **If you copy the source to a CRM,** copy how you know it too: *tracked*, *self-reported*, or *guessed*. Never let a guess replace something better.
- **Don't fill blanks from timing alone.** "They signed up during the campaign" is a guess. Label it or leave it unknown.

This shows the first source the tool *saw*. It still can't show the friend who recommended you, or whether they'd have come anyway.
