# TC-014 - Delete Product From Cart

## Priority
High

## Type
Functional / Positive

## User Story
As a user, I want to remove products from my cart so that I can update my purchase selection.

## Preconditions
- A product exists in the cart.

## Test Data
- Product: any product added to cart

## Steps
1. Add a product to the cart.
2. Navigate to Cart.
3. Click Delete for the product.

## Expected Result
The product is removed from the cart.

## Suggested Assertions
- Product row disappears.
- Total price updates.
- Cart becomes empty if only one product existed.

## Suggested Playwright Tags
`@cart` `@delete` `@regression`
