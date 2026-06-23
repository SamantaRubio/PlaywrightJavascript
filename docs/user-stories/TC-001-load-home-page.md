# TC-001 - Load Home Page

## Priority
High

## Type
Smoke / UI

## User Story
As a visitor, I want to open the Demoblaze home page so that I can browse available products.

## Preconditions
- The application is available.

## Test Data
- URL: `https://www.demoblaze.com/`

## Steps
1. Navigate to the home page.
2. Wait for the product catalog to load.

## Expected Result
The home page loads successfully and products are displayed.

## Suggested Assertions
- Page title or navbar is visible.
- Product cards are visible.
- Categories section is visible.
- Cart link is visible.

## Suggested Playwright Tags
`@home` `@smoke` `@ui`
