# TC-015 - Open Place Order Modal

## Priority
High

## Type
Functional / Positive

## User Story
As a user, I want to open the order form so that I can complete my purchase.

## Preconditions
- At least one product exists in the cart.

## Test Data
- Product: any product added to cart

## Steps
1. Add a product to the cart.
2. Navigate to Cart.
3. Click Place Order.

## Expected Result
The Place Order modal is displayed.

## Suggested Assertions
- Modal title is visible.
- Name field is visible.
- Country field is visible.
- City field is visible.
- Credit card field is visible.
- Purchase button is visible.

## Suggested Playwright Tags
`@checkout` `@cart` `@smoke`
