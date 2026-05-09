# Regression Test Plan

## Goal

Start test coverage from the first implementation milestone, as required by issue #2.

## Unit Tests

| Unit | Behavior |
| --- | --- |
| role adapter | maps token claims to UI roles |
| module registry | enables/disables modules by role and deployment |
| route guard | returns allowed/forbidden/redirect decisions |
| status formatter | maps transaction states to labels and variants |
| failure metric helper | computes count/rate/trend from API DTOs |
| API client mapper | normalizes success/error responses |

## Integration Tests

| Flow | Expected result |
| --- | --- |
| unauthenticated login | protected route redirects to `/login` |
| role-aware shell | nav shows only allowed modules |
| transaction filters | status/date/batch/failure filters persist in query state |
| transaction detail | row selection opens detail panel |
| failure dashboard | empty, partial, and non-empty states render correctly |
| voucher import | pending, complete, failed states render correctly |
| module settings | disabled module disappears from nav and direct route is blocked |

## E2E Smoke Tests

1. Login to dashboard.
2. Open transactions.
3. Filter failed transactions.
4. Open transaction detail.
5. Open failure-rate dashboard.
6. Open voucher module.
7. Confirm role-limited navigation.

## Manual Validation

- Compare MVP screens against Figma or mi-fi prototype.
- Compare required routes against Angular workflow inventory.
- Verify GovStack/non-GovStack module toggle behavior.
- Verify DFSP and government users do not see each other's restricted modules.
- Present midpoint and final demo to Mifos community.

## Test Stack Note

Exact stack should follow mentor preference. Proposal can suggest Vitest + React Testing Library + Playwright, but should label this as proposed unless maintainers confirm.
