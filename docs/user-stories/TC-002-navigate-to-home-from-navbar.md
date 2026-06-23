# TC-002 - Navigate To Home From Navbar

## Priority
Medium

## Type
Navigation / Positive

## User Story
As a user, I want to return to the home page from the navbar so that I can continue browsing products.

## Preconditions
- The application is available.
- User is on another page, such as Cart.

## Test Data
- Start page: Cart page

## Steps
1. Navigate to the Cart page.
2. Click the Home link in the navbar.

## Expected Result
The user is redirected to the home page.

## Suggested Assertions
- Home page product catalog is visible.
- Categories are visible.
- Cart table is no longer the main content.

## Suggested Playwright Tags
`@navigation` `@home` `@regression`
