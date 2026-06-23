# TC-011 - Add Multiple Products To Cart

## Priority
High

## Type
Functional / Positive

## User Story
As a user, I want to add multiple products to my cart so that I can purchase more than one item.

## Preconditions
- The application is available.

## Test Data
- Product 1: first available product
- Product 2: second available product

## Steps
1. Open the home page.
2. Open the first product.
3. Add it to cart.
4. Return to the home page.
5. Open another product.
6. Add it to cart.
7. Navigate to Cart.

## Expected Result
Both products are displayed in the cart.

## Suggested Assertions
- Cart contains two product rows.
- Both product names are visible.
- Total price is updated.

## Suggested Playwright Tags
`@cart` `@regression` `@positive`
