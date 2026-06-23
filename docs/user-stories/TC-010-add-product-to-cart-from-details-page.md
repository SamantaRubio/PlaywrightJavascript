# TC-010 - Add Product To Cart From Details Page

## Priority
High

## Type
Functional / Positive

## User Story
As a user, I want to add a product to my cart so that I can purchase it later.

## Preconditions
- Product details page is open.

## Test Data
- Product: any available product

## Steps
1. Open a product details page.
2. Click Add to cart.
3. Accept the confirmation alert.

## Expected Result
The product is added to the cart successfully.

## Suggested Assertions
- Confirmation alert appears.
- Alert text confirms product was added.
- Product appears in the cart.

## Suggested Playwright Tags
`@cart` `@product` `@smoke` `@positive`
