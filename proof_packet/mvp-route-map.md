# MVP Route Map

## Route Table

| Route | Primary role | Data needed | Angular equivalent | React component | Issue coverage | First test |
| --- | --- | --- | --- | --- | --- | --- |
| `/login` | all users | Keycloak/OIDC session, tenant id | `src/app/login`, `src/app/core/authentication` | `AuthPage` | authenticated login | unauthenticated user can reach login |
| `/` | all authenticated users | user profile, roles, enabled modules | `src/app/core/shell`, `src/app/home` | `OperationsShell` | role-specific views | shell renders only allowed modules |
| `/transactions` | operator, admin | transaction page, status, batch id, failure reason | `src/app/payment-hub/transactions` | `TransactionListPage` | bulk transaction view | failed filter returns failed rows |
| `/transactions/:id` | operator, admin | transaction detail, transfer/sub-batch, status history | `src/app/payment-hub/transactions`, `sub-batches`, `transfers` | `TransactionDetailPanel` | operations MVP | opens detail from table row |
| `/reports/failures` | admin, operator | failure metrics, time window, group-by reason | `src/app/visualizations` | `FailureReportPage` | reporting/dashboard, failure rates | renders empty and non-empty metric states |
| `/government/g2p` | government_operator, admin | enabled module, program/batch summary | `src/app/payment-hub` | `GovernmentG2PPage` | GovStack, G2P | visible for government role |
| `/government/p2g` | government_operator, admin | enabled module, collection/payment summary | `src/app/payment-hub` | `GovernmentP2GPage` | GovStack, P2G | visible for government role |
| `/dfsp/operations` | dfsp_operator, admin | DFSP operation summary, status, failures | `src/app/payment-hub` | `DFSPOperationsPage` | DFSP orchestration | hidden from voucher-only role |
| `/vouchers` | voucher_operator, admin | voucher list, status, beneficiary count | `src/app/vouchers/vouchers`, `voucher-management` | `VoucherListPage` | vouchers | voucher operator can access |
| `/vouchers/import` | voucher_operator, admin | import batch, upload status, callback errors | `src/app/vouchers/vouchers-bulk-import` | `VoucherImportPage` | vouchers, bulk import | shows failed import state |
| `/settings/modules` | admin | enabled module list, deployment profile | `src/app/settings`, `configuration` | `ModuleSettingsPage` | modular deployment | toggled module changes nav visibility |

## Component Boundary

```text
OperationsShell
  -> ModuleNavigation
  -> RouteGuard
  -> FeaturePage
      -> Query hook
      -> Typed service client
      -> ShadCN table/card/form components
```

## MVP Rule

Every route must have one visible screen state and one regression test before being counted as delivered.
