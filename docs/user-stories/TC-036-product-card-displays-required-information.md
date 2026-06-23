# TC-036 - Product Card Displays Required Information

## Priority
High

## Type
UI / Validation

## User Story
As a user, I want each product card to show important information so that I can decide what to open.

## Preconditions
- The home page is loaded.
- Product cards are visible.

## Test Data
- Product card: first visible product

## Steps
1. Open the home page.
2. Inspect the first product card.

## Expected Result
The product card displays image, title, price and description.

## Suggested Assertions
- Product image is visible.
- Product title is visible.
- Product price is visible.
- Product description is visible.

## Suggested Playwright Tags
`@catalog` `@ui` `@validation`
