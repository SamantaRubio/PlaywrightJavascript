# TC-021 - Sign Up With Existing User

## Priority
High

## Type
Negative / Validation

## User Story
As a user, I want to receive an error when trying to register an existing username so that duplicate accounts are prevented.

## Preconditions
- The application is available.
- Username already exists.

## Test Data
- Username: existing registered username
- Password: `Password123!`

## Steps
1. Open the home page.
2. Click Sign up.
3. Enter an existing username.
4. Enter a password.
5. Click Sign up.

## Expected Result
The application prevents duplicate registration and displays an error alert.

## Suggested Assertions
- Error alert is displayed.
- Alert text indicates the user already exists.
- User is not registered again.

## Suggested Playwright Tags
`@signup` `@auth` `@negative` `@validation`
