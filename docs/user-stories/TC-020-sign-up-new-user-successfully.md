# TC-020 - Sign Up New User Successfully

## Priority
High

## Type
Functional / Positive

## User Story
As a new user, I want to create an account so that I can log in to the store.

## Preconditions
- The application is available.
- Username has not been used before.

## Test Data
- Username: `testuser_${timestamp}`
- Password: `Password123!`

## Steps
1. Open the home page.
2. Click Sign up.
3. Enter a new username.
4. Enter a password.
5. Click Sign up.

## Expected Result
The user account is created successfully.

## Suggested Assertions
- Confirmation alert is displayed.
- Alert text indicates successful sign up.
- Sign up modal closes or can be closed.

## Suggested Playwright Tags
`@signup` `@auth` `@positive` `@regression`
