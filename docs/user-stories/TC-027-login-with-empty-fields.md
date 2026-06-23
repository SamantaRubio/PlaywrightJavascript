# TC-027 - Login With Empty Fields

## Priority
Medium

## Type
Validation / Negative

## User Story
As a user, I should not be able to submit the login form without credentials.

## Preconditions
- Login modal is open.

## Test Data
- Username: empty
- Password: empty

## Steps
1. Open the home page.
2. Click Log in.
3. Leave username and password empty.
4. Click Log in.

## Expected Result
The application prevents login and displays a validation alert.

## Suggested Assertions
- Alert is displayed.
- User is not logged in.
- Welcome username message is not visible.

## Suggested Playwright Tags
`@login` `@auth` `@validation` `@negative`
