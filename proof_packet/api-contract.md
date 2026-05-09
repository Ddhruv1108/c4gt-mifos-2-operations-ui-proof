# API Contract

## Purpose

Make PH-EE backend integration concrete for the proposal without claiming exact backend routes are confirmed.

This is an API-facing proposal contract. Final endpoint names and schemas should follow maintainer guidance and source confirmation.

## Boundary

```text
React screens
  -> query hooks
  -> typed API clients
  -> PH-EE service endpoints
```

No raw `fetch()` calls should live inside page components. Screens should call query hooks. Query hooks should call typed service clients. Clients should normalize success and error responses into UI-safe shapes.

## Service Groups

| Service group | UI use |
| --- | --- |
| Operations backend | transactions, transfers, sub-batches, status history. |
| Bulk connector | batch import/list/status flows. |
| Vouchers backend | voucher management, voucher bulk import, callback status. |
| Account management backend | users, roles, account mapping if in scope. |
| Auth/Keycloak | login/session, claims, role mapping. |

## UI DTOs

```text
TransactionSummary
  id, batchId, type, amount, currency, payer, payee, status, failureReason, updatedAt

TransactionDetail
  id, batchId, transferId, party, statusHistory, failureReason, rawReference, timestamps

BatchSummary
  id, totalCount, successCount, failedCount, pendingCount, createdAt, updatedAt

FailureMetric
  reason, count, rate, trendDirection, timeWindow

VoucherBatch
  id, status, voucherCount, failedCount, callbackUrl, createdAt

UserRole
  userId, roles, tenantId

EnabledModule
  moduleId, label, enabled, allowedRoles
```

## Proposal Endpoint Contracts

```text
GET /transactions?status=failed&batchId=...&from=...&to=...&limit=25&offset=0
  -> TransactionSummaryPage

GET /transactions/:id
  -> TransactionDetail

GET /reports/failures?from=...&to=...&groupBy=reason
  -> FailureMetric[]

GET /vouchers/imports?status=...&limit=25&offset=0
  -> VoucherBatchPage

GET /modules
  -> EnabledModule[]
```

## Query Rules

- Use server-side pagination for large lists.
- Use query parameters for filters, sorting, limit, and offset.
- Request only fields needed by the screen where backend supports projection.
- Keep dashboard metric helpers separate from display components.
- Represent backend outages separately from empty data.

## Error Categories

| Category | UI behavior |
| --- | --- |
| `unauthenticated` | redirect to login |
| `forbidden` | show role-limited access state |
| `not_found` | show missing transaction/batch state |
| `validation_error` | show invalid filter/input message |
| `service_down` | show retry card and preserve filters |
| `partial_data` | show available metrics with warning |

## Tests

- transaction query preserves status/date/batch filters;
- failed transaction response maps to table row;
- service-down response shows retry state;
- forbidden response does not render protected data;
- failure metrics map to dashboard cards;
- voucher import errors map to import status UI.
