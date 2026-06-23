# TC-007 - Navigate Product Pagination Previous

## Priority
Medium

## Type
Functional / Navigation

## User Story
As a user, I want to return to the previous product page so that I can review earlier products.

## Preconditions
- User is on a paginated product page after clicking Next.

## Test Data
- Action: Click `Previous`

## Steps
1. Open the home page.
2. Click Next.
3. Click Previous.

## Expected Result
The first set of products is displayed again.

## Suggested Assertions
- Product list returns to initial products.
- Products are visible.
- No error appears.

## Suggested Playwright Tags
`@catalog` `@pagination` `@regression`
