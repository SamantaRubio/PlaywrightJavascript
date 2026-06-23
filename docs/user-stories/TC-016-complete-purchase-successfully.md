# TC-016 - Complete Purchase Successfully

## Priority
High

## Type
E2E / Positive

## User Story
As a user, I want to complete a purchase so that I can buy products from the store.

## Preconditions
- At least one product exists in the cart.

## Test Data
- Name: `Test User`
- Country: `Mexico`
- City: `Guadalajara`
- Credit Card: `4111111111111111`
- Month: `12`
- Year: `2028`

## Steps
1. Add a product to the cart.
2. Navigate to Cart.
3. Click Place Order.
4. Fill all order fields.
5. Click Purchase.

## Expected Result
The purchase is completed successfully and a confirmation message is displayed.

## Suggested Assertions
- Success confirmation modal is visible.
- Confirmation text contains successful purchase message.
- Order details are displayed.
- OK button is visible.

## Suggested Playwright Tags
`@checkout` `@purchase` `@e2e` `@smoke`
