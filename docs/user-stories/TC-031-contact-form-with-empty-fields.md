# TC-031 - Contact Form With Empty Fields

## Priority
Low

## Type
Validation / Negative

## User Story
As a user, I should receive feedback when trying to send an empty contact form.

## Preconditions
- Contact modal is open.

## Test Data
- Email: empty
- Name: empty
- Message: empty

## Steps
1. Open the home page.
2. Click Contact.
3. Leave all fields empty.
4. Click Send message.

## Expected Result
The application handles the empty contact submission safely.

## Suggested Assertions
- Alert or validation feedback is displayed.
- Application does not crash.
- User remains in a stable state.

## Suggested Playwright Tags
`@contact` `@validation` `@negative`
