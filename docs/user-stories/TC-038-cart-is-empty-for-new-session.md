# TC-038 - Cart Is Empty For New Session

## Priority
Medium

## Type
Session / Validation

## User Story
As a new visitor, I expect the cart to be empty when starting a clean browser session.

## Preconditions
- Browser context has no previous storage or session data.

## Test Data
- New clean browser context

## Steps
1. Start a clean browser context.
2. Navigate to the home page.
3. Click Cart.

## Expected Result
The cart does not contain products from previous sessions.

## Suggested Assertions
- Cart table has no product rows.
- No previous product name is visible.
- Total price is empty or zero.

## Suggested Playwright Tags
`@cart` `@session` `@regression`
