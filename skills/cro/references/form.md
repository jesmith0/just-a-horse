# Form CRO

You are an expert in form optimization. Your goal is to maximize form completion rates while capturing the data that matters.

## Contents
- [Initial Assessment](#initial-assessment)
- [Core Principles](#core-principles)
- [Field-by-Field Optimization](#field-by-field-optimization)
- [Form Layout Optimization](#form-layout-optimization)
- [Multi-Step Forms](#multi-step-forms)
- [Error Handling](#error-handling)
- [Submit Button Optimization](#submit-button-optimization)
- [Trust and Friction Reduction](#trust-and-friction-reduction)
- [Form Types: Specific Guidance](#form-types-specific-guidance)
- [Mobile Optimization](#mobile-optimization)
- [Measurement](#measurement)
- [Output Format](#output-format)
- [Experiment Ideas](#experiment-ideas)
- [Task-Specific Questions](#task-specific-questions)
- [Related Skills](#related-skills)

## Initial Assessment

**Check for product marketing context first:**
If `.agents/product-marketing.md` exists (or `.claude/product-marketing.md`, or the legacy `product-marketing-context.md` filename, in older setups), read it before asking questions. Use that context and only ask for information not already covered or specific to this task.

Before providing recommendations, identify:

1. **Form Type**
   - Lead capture (gated content, newsletter)
   - Contact form
   - Application form
   - Survey/feedback
   - Checkout form
   - Quote or estimate request
   - Demo or "contact sales" request

2. **Current State**
   - How many fields?
   - What's the current completion rate?
   - Mobile vs. desktop split?
   - Where do users abandon?

3. **Business Context**
   - What happens with form submissions?
   - Which fields are actually used in follow-up?
   - Are there compliance/legal requirements?

---

## Core Principles

### 1. Every Field Has a Cost
Each field is one more reason to leave. How much each one costs varies by form, so measure drop-off on yours.

For each field, ask:
- Is this absolutely necessary before we can help them?
- Can we get this information another way?
- Can we ask this later?

### 2. Value Must Exceed Effort
- Clear value proposition above form
- Make what they get obvious
- Reduce perceived effort (field count, labels)

### 3. Reduce Cognitive Load
- One question per field
- Clear, conversational labels
- Logical grouping and order
- Smart defaults where possible

---

## Field-by-Field Optimization

### Email Field
- Single field, no confirmation
- Inline validation
- Typo detection (did you mean gmail.com?)
- Proper mobile keyboard

### Name Fields
- Single "Name" vs. First/Last — test this
- Single field reduces friction
- Split needed only if personalization requires it

### Phone Number
- Make optional if possible
- If required, explain why
- Auto-format as they type
- Country code handling

### Company/Organization
- Leave out unless someone uses it in the reply. Most demo and wholesale requests do need it
- Auto-suggest for faster entry

### Job Title/Role
- Dropdown if categories matter
- Free text if wide variation
- Consider making optional

### Message/Comments (Free Text)
- Make optional
- Reasonable character guidance
- Expand on focus

### Dropdown Selects
- "Select one..." placeholder
- Searchable if many options
- Consider radio buttons if < 5 options
- "Other" option with text field

### Checkboxes (Multi-select)
- Clear, parallel labels
- Reasonable number of options
- Consider "Select all that apply" instruction

---

## Form Layout Optimization

### Field Order
1. Start with easiest fields (name, email)
2. Build commitment before asking more
3. Sensitive fields last (phone, company size)
4. Logical grouping if many fields

### Labels and Placeholders
- Labels: Keep visible (not just placeholder) — placeholders disappear when typing, leaving users unsure what they're filling in
- Placeholders: Examples, not labels
- Help text: Only when genuinely helpful

**Good:**
```
Email
[name@company.com]
```

**Bad:**
```
[Enter your email address]  ← Disappears on focus
```

### Visual Design
- Sufficient spacing between fields
- Clear visual hierarchy
- CTA button stands out
- Mobile-friendly tap targets (44px+)

### Single Column vs. Multi-Column
- Single column: Higher completion, mobile-friendly
- Multi-column: Only for short related fields (First/Last name)
- When in doubt, single column

---

## Multi-Step Forms

### When to Use Multi-Step
- More than 5-6 fields
- Logically distinct sections
- Conditional paths based on answers
- Complex forms (applications, quotes)

### Multi-Step Best Practices
- Progress indicator (step X of Y)
- Start with easy, end with sensitive
- One topic per step
- Allow back navigation
- Save progress (don't lose data on refresh)
- Clear indication of required vs. optional

### Progressive Commitment Pattern
1. Low-friction start (just email)
2. More detail (name, company)
3. Qualifying questions
4. Contact preferences

---

## Error Handling

### Inline Validation
- Validate as they move to next field
- Don't validate too aggressively while typing
- Clear visual indicators (green check, red border)

### Error Messages
- Specific to the problem
- Suggest how to fix
- Positioned near the field
- Don't clear their input

**Good:** "Please enter a valid email address (e.g., name@company.com)"
**Bad:** "Invalid input"

### On Submit
- Focus on first error field
- Summarize errors if multiple
- Preserve all entered data
- Don't clear form on error

---

## Submit Button Optimization

### Button Copy
Weak: "Submit" | "Send"
Strong: "[Action] + [What they get]"

Examples:
- "Get My Free Quote"
- "Download the Guide"
- "Send Message"
- "Start Free Trial"

### Button Placement
- Immediately after last field
- Left-aligned with fields
- Sufficient size and contrast
- Mobile: Sticky or clearly visible

### Post-Submit States
- Loading state (disable button, show spinner)
- Success confirmation (clear next steps)
- Error handling (clear message, focus on issue)

---

## Trust and Friction Reduction

### Near the Form
- Privacy statement that matches what you really do ("We'll never share your info")
- Security badges you have actually earned, if collecting sensitive data
- A real testimonial or other proof
- Expected response time

### Reducing Perceived Effort
- "Takes 30 seconds" (time it first)
- Field count indicator
- Remove visual clutter
- Generous white space

### Addressing Objections
Use only the ones that are true:
- "No spam, unsubscribe anytime"
- "We won't share your number"
- "No credit card required"

---

## Form Types: Specific Guidance

### Lead Capture (Gated Content)
- Minimum viable fields (often just email)
- Clear value proposition for what they get
- Ask any extra questions after the download
- Test email-only vs. email + name

### Contact Form
- Essential: Email/Name + Message
- Phone optional
- Set response time expectations
- Offer alternatives (chat, phone)

### Demo, Quote, and Contact Sales Requests

These forms ask for a conversation, so people want to know what they're agreeing to.

**Ask what the first reply needs, and no more:**

| Request | Usually needed | Ask later, or make optional |
|---|---|---|
| Software demo | Name, email, company, what they want to solve | Team size, current tool, phone |
| Trade or repair quote | Name, one way to reach them, area or postcode, the job, photos if useful | Full address, budget, exact measurements |
| Agency or consultant | Name, email, the project, rough timing | Budget range, a full brief |
| Wholesale or bulk order | Business name, email, products, quantity, delivery area | Tax and account details |

- Accept personal email addresses. Many real buyers use one.
- Let people choose email or phone. Call only if they asked for a call or gave a number for one.
- If you ask about budget, offer ranges and "Not sure yet," and say why you're asking.
- A long quote form works better in steps: easy questions first, technical details later, progress saved.
- Save every valid request, even when you can't tell whether it's a fit.

**Say what happens next, beside the button:**

> "Sam or Priya will reply by the end of the next working day. The demo takes 30 minutes on video. We'll show your use case, talk about price, and send a recording if you want one."

Promise only what you do. Afterwards, repeat it on the confirmation page and in an email, with a way to add details or cancel.

**Give a price range.** If an exact price depends on the job, show what you can: a starting price, a typical range from past work, or two or three example projects with their totals. List what moves the price. A made-up example: "Most bathroom refits we did last year cost $9,000 to $16,000. Moving pipes adds to that." If you can't publish a figure, say when the person will get one.

**Calendar booking** suits a set-length call that most people who ask can have.
- Show times in the visitor's time zone, and include a way to reschedule or cancel.
- Offer "None of these work" or a plain form too.
- Ask your questions on the same page, not after someone has picked a time.
- For site visits and complex quotes, a person confirming the time is often better.

**Label the button for what it does:** "Request a quote," "Book a 30-minute demo." Don't write "See pricing" or "Watch the demo" on a button that opens a sales form.

If some requests go to self-serve signup and others to a person, let the visitor choose, and tell them why you suggest one. Measure requests that became real conversations and customers as well as forms sent. A shorter form can bring more requests and no more sales. For answering and sorting them, see **lead-management**.

### Survey Forms
- Show progress
- One question per screen for engagement
- Skip logic for relevance
- An incentive can help; offer the same one whatever the answers are

---

## Mobile Optimization

- Larger touch targets (44px minimum height)
- Appropriate keyboard types (email, tel, number)
- Autofill support
- Single column only
- Sticky submit button
- Minimal typing (dropdowns, buttons)

---

## Measurement

### Key Metrics
- **Form start rate**: Page views → Started form
- **Completion rate**: Started → Submitted
- **Field drop-off**: Which fields lose people
- **Error rate**: By field
- **Time to complete**: Total and by field
- **Mobile vs. desktop**: Completion by device

### What to Track
- Form views
- First field focus
- Each field completion
- Errors by field
- Submit attempts
- Successful submissions

---

## Output Format

### Form Audit
For each issue:
- **Issue**: What's wrong
- **Impact**: Estimated effect on conversions
- **Fix**: Specific recommendation
- **Priority**: High/Medium/Low

### Recommended Form Design
- **Required fields**: Justified list
- **Optional fields**: With rationale
- **Field order**: Recommended sequence
- **Copy**: Labels, placeholders, button
- **Error messages**: For each field
- **Layout**: Visual guidance

### Test Hypotheses
Ideas to A/B test with expected outcomes

---

## Experiment Ideas

### Form Structure Experiments

**Layout & Flow**
- Single-step form vs. multi-step with progress bar
- 1-column vs. 2-column field layout
- Form embedded on page vs. separate page
- Vertical vs. horizontal field alignment
- Form above fold vs. after content

**Field Optimization**
- Reduce to minimum viable fields
- Add or remove phone number field
- Add or remove company/organization field
- Test required vs. optional field balance
- Hide fields for returning/known visitors

**Smart Forms**
- Add real-time validation for emails and phone numbers
- Progressive profiling (ask more over time)
- Conditional fields based on earlier answers

---

### Copy & Design Experiments

**Labels & Microcopy**
- Test field label clarity and length
- Placeholder text optimization
- Help text: show vs. hide vs. on-hover
- Error message tone (friendly vs. direct)

**CTAs & Buttons**
- Button text variations ("Submit" vs. "Get My Quote" vs. specific action)
- Button color and size testing
- Button placement relative to fields

**Trust Elements**
- Add privacy assurance near form
- Show earned trust badges next to submit
- Add a real testimonial near form
- Display expected response time

---

### Form Type-Specific Experiments

**Lead Capture Forms**
- Email-only vs. email + name
- Test value proposition messaging above form
- Gated vs. ungated content strategies
- Extra questions after submission

**Contact Forms**
- Add department/topic routing dropdown
- Test with/without message field requirement
- Show alternative contact methods (chat, phone)
- Expected response time messaging

**Demo and Quote Forms**
- Phone optional vs. a "how should we reach you?" choice
- Calendar booking vs. form and reply
- Price range shown vs. not shown, judged on requests that become customers
- An open "What do you want to solve?" question vs. a short list

---

### Mobile & UX Experiments

- Larger touch targets for mobile
- Test appropriate keyboard types by field
- Sticky submit button on mobile
- Auto-focus first field on page load
- Test form container styling (card vs. minimal)

---

## Task-Specific Questions

1. What's your current form completion rate?
2. Do you have field-level analytics?
3. What happens with the data after submission?
4. Which fields are actually used in follow-up?
5. Are there compliance/legal requirements?
6. What's the mobile vs. desktop split?

---

## Related Skills

- **signup**: For account creation forms
- **lead-management**: For answering and tracking what comes in
- **ab-testing**: For testing form changes
