# TC-024 - Login Successfully

## Priority
High

## Type
Functional / Positive

## User Story
As a registered user, I want to log in so that I can access authenticated store features.

## Preconditions
- The application is available.
- A valid user account exists.

## Test Data
- Username: valid registered username
- Password: valid password

## Steps
1. Open the home page.
2. Click Log in.
3. Enter a valid username.
4. Enter a valid password.
5. Click Log in.

## Expected Result
The user logs in successfully.

## Suggested Assertions
- Welcome username message is visible.
- Log out option is visible.
- Log in option is no longer visible.

## Suggested Playwright Tags
`@login` `@auth` `@smoke` `@positive`
