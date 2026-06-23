# TC-037 - Cart Persists After Page Refresh

## Priority
Medium

## Type
Session / Regression

## User Story
As a user, I want products in my cart to remain after refreshing the page so that I do not lose my selection.

## Preconditions
- A product has been added to the cart.

## Test Data
- Product: any available product

## Steps
1. Add a product to the cart.
2. Navigate to Cart.
3. Refresh the page.

## Expected Result
The cart still displays the added product after refresh.

## Suggested Assertions
- Product remains visible in the cart.
- Total price remains visible.
- Place Order button remains available.

## Suggested Playwright Tags
`@cart` `@session` `@regression`
