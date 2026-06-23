# TC-018 - Close Place Order Modal

## Priority
Medium

## Type
UI / Functional

## User Story
As a user, I want to close the order form so that I can return to my cart without purchasing.

## Preconditions
- Place Order modal is open.

## Test Data
- Product: any product in cart

## Steps
1. Add a product to the cart.
2. Open Place Order modal.
3. Click Close.

## Expected Result
The modal closes and the cart remains visible.

## Suggested Assertions
- Place Order modal is hidden.
- Cart page is visible.
- Product remains in the cart.

## Suggested Playwright Tags
`@checkout` `@modal` `@ui`
