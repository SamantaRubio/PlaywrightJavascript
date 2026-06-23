# TC-026 - Login With Invalid Username

## Priority
High

## Type
Negative / Validation

## User Story
As a user, I want to see an error when I use an invalid username so that I understand the login failed.

## Preconditions
- The application is available.

## Test Data
- Username: `invalid_user_${timestamp}`
- Password: `Password123!`

## Steps
1. Open the home page.
2. Click Log in.
3. Enter an invalid username.
4. Enter any password.
5. Click Log in.

## Expected Result
The application prevents login and displays an error alert.

## Suggested Assertions
- Error alert is displayed.
- User is not logged in.
- Log in option remains available.

## Suggested Playwright Tags
`@login` `@auth` `@negative`
