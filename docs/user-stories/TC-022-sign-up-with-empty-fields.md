# TC-022 - Sign Up With Empty Fields

## Priority
Medium

## Type
Validation / Negative

## User Story
As a user, I should not be able to submit the sign up form with empty credentials.

## Preconditions
- Sign up modal is open.

## Test Data
- Username: empty
- Password: empty

## Steps
1. Open the home page.
2. Click Sign up.
3. Leave username and password empty.
4. Click Sign up.

## Expected Result
The application prevents registration and displays a validation alert.

## Suggested Assertions
- Alert is displayed.
- User account is not created.
- Modal remains available.

## Suggested Playwright Tags
`@signup` `@validation` `@negative`
