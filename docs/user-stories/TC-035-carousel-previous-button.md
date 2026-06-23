# TC-035 - Carousel Previous Button

## Priority
Low

## Type
UI / Functional

## User Story
As a visitor, I want to move to the previous carousel slide so that I can review promotional content.

## Preconditions
- The home page is loaded.
- Carousel is visible.

## Test Data
- Action: click Previous carousel control

## Steps
1. Open the home page.
2. Click the Next carousel control.
3. Click the Previous carousel control.

## Expected Result
The carousel returns to the previous slide.

## Suggested Assertions
- Active slide changes.
- Carousel remains visible.
- No console or UI error appears.

## Suggested Playwright Tags
`@home` `@carousel` `@ui`
