# TC-013 - Verify Product Data In Cart

## Priority
High

## Type
Functional / Positive

## User Story
As a user, I want the cart to display correct product information so that I can confirm what I am buying.

## Preconditions
- A product has been added to the cart.

## Test Data
- Product: any available product

## Steps
1. Add a product to the cart.
2. Navigate to Cart.
3. Review the product information.

## Expected Result
The cart displays the correct product title and price.

## Suggested Assertions
- Product title matches the selected product.
- Product price is visible.
- Total price includes the product price.

## Suggested Playwright Tags
`@cart` `@validation` `@regression`
