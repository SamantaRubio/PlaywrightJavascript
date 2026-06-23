# TC-030 - Send Contact Message Successfully

## Priority
Medium

## Type
Functional / Positive

## User Story
As a user, I want to send a contact message so that I can communicate with the store.

## Preconditions
- Contact modal is open.

## Test Data
- Email: `test@example.com`
- Name: `Test User`
- Message: `This is a test message.`

## Steps
1. Open the home page.
2. Click Contact.
3. Enter contact email.
4. Enter contact name.
5. Enter message.
6. Click Send message.

## Expected Result
The message is sent and a confirmation alert appears.

## Suggested Assertions
- Confirmation alert is displayed.
- Alert text confirms message was sent.
- Modal closes or can be closed.

## Suggested Playwright Tags
`@contact` `@positive` `@regression`
