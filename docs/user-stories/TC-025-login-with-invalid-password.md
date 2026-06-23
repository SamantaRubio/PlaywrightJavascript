# TC-025 - Login With Invalid Password

## Priority
High

## Type
Negative / Validation

## User Story
As a registered user, I want to see an error when I enter an incorrect password so that I know the login failed.

## Preconditions
- The application is available.
- A valid username exists.

## Test Data
- Username: valid registered username
- Password: `WrongPassword123!`

## Steps
1. Open the home page.
2. Click Log in.
3. Enter a valid username.
4. Enter an invalid password.
5. Click Log in.

## Expected Result
The application prevents login and displays an error alert.

## Suggested Assertions
- Error alert is displayed.
- User is not logged in.
- Welcome username message is not visible.

## Suggested Playwright Tags
`@login` `@auth` `@negative`
