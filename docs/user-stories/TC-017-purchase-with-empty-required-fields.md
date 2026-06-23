# TC-017 - Purchase With Empty Required Fields

## Priority
High

## Type
Validation / Negative

## User Story
As a user, I should not be able to complete a purchase without required information.

## Preconditions
- At least one product exists in the cart.
- Place Order modal is open.

## Test Data
- Empty order form

## Steps
1. Add a product to the cart.
2. Open Place Order modal.
3. Leave all fields empty.
4. Click Purchase.

## Expected Result
The application prevents the purchase and displays a validation alert.

## Suggested Assertions
- Alert is displayed.
- Purchase confirmation is not displayed.
- User remains in the order flow.

## Suggested Playwright Tags
`@checkout` `@validation` `@negative`
