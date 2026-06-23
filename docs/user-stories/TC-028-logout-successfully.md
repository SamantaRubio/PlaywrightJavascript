# TC-028 - Logout Successfully

## Priority
High

## Type
Functional / Positive

## User Story
As a logged-in user, I want to log out so that my session ends.

## Preconditions
- User is logged in.

## Test Data
- Username: valid registered username
- Password: valid password

## Steps
1. Log in with valid credentials.
2. Click Log out.

## Expected Result
The user is logged out successfully.

## Suggested Assertions
- Log in option is visible again.
- Sign up option is visible.
- Welcome username message is hidden.

## Suggested Playwright Tags
`@logout` `@auth` `@smoke`
