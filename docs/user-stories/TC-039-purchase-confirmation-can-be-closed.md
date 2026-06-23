# TC-039 - Purchase Confirmation Can Be Closed

## Priority
Medium

## Type
Functional / UI

## User Story
As a user, I want to close the purchase confirmation so that I can return to the store after buying.

## Preconditions
- A purchase has been completed successfully.

## Test Data
- Valid purchase data

## Steps
1. Add a product to the cart.
2. Complete the purchase form.
3. Click Purchase.
4. Click OK on the confirmation modal.

## Expected Result
The confirmation modal closes successfully.

## Suggested Assertions
- Confirmation modal is hidden.
- User returns to the store interface.
- Application remains usable.

## Suggested Playwright Tags
`@checkout` `@purchase` `@ui`
