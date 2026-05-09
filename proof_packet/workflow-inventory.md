# Workflow Inventory

## Purpose

Map actual operator tasks from the Angular Operations Web surfaces into a bounded React/ShadCN MVP.

## Task Matrix

| Angular path | Operator task | Why it matters | React MVP status | Proof source |
| --- | --- | --- | --- | --- |
| `src/app/payment-hub/transactions` | Filter failed transactions and inspect high-risk rows. | Core operations visibility and triage speed. | Mandatory MVP | `mifi-prototype.html`, `mvp-route-map.md` |
| `src/app/payment-hub/transactions` + detail-related surfaces (`sub-batches`, `transfers`) | Open transaction detail and read status/failure context. | Operators need action context, not list-only views. | Mandatory MVP | `mifi-prototype.html`, `mvp-route-map.md` |
| `src/app/vouchers/vouchers-bulk-import` | Check voucher import status and investigate failed rows. | Issue explicitly includes voucher workflows. | Mandatory MVP | `mifi-prototype.html`, `mvp-route-map.md` |
| `src/app/visualizations` | Monitor failure-rate trends and top failure reasons. | Issue explicitly asks reporting/dashboard and failure-rate visibility. | Mandatory MVP | `mifi-prototype.html`, `api-contract.md` |
| `src/app/payment-hub` | Open Government G2P/P2G orchestration entry points. | GovStack orchestration is in issue scope. | Skeleton unless mentors expand depth | `mvp-route-map.md` |
| `src/app/payment-hub` | Open DFSP orchestration entry point. | DFSP orchestration is in issue scope. | Skeleton unless mentors expand depth | `mvp-route-map.md` |
| `src/app/settings` + `src/app/configuration` | Enable/disable deployment modules (GovStack/non-GovStack profile fit). | Issue asks modular deployment and maintainability. | Skeleton unless mentors expand depth | `mifi-prototype.html`, `mvp-route-map.md` |

## Angular to React Mapping (Source-Based)

| Angular source path | Operator flow | Proposed React surface | Expected API dependency group | Evidence |
| --- | --- | --- | --- | --- |
| `src/app/payment-hub/transactions` | failed tx triage + detail drilldown | `/transactions`, `/transactions/:id` | operations backend | `02-transactions-failed-filter.png`, `mvp-route-map.md` |
| `src/app/visualizations` | failure-rate monitoring | `/reports/failures` | operations metrics/reporting | `03-failure-dashboard.png`, `api-contract.md` |
| `src/app/vouchers/vouchers-bulk-import` | voucher import status + failed rows | `/vouchers/imports` | vouchers backend | `04-voucher-import-status.png`, `mvp-route-map.md` |
| `src/app/payment-hub` | government G2P batch + P2G queue status | `/government/g2p`, `/government/p2g` | operations backend + bulk connector | `wf-shell.png`, `mvp-route-map.md` |
| `src/app/payment-hub` | DFSP operations summary | `/dfsp/operations` | operations backend | `wf-modules.png`, `mvp-route-map.md` |

## Existing Angular Surfaces Checked

- `src/app/payment-hub`
- `src/app/vouchers`
- `src/app/visualizations`
- `src/app/users`
- `src/app/core`
- `src/app/account-mapper`
- `src/app/configuration`
- `src/app/settings`

## Issue Requirement Coverage

| Requirement | MVP status | React MVP response |
| --- | --- | --- |
| Figma best-practice screens | Planned | Week 1-2 wireframes; current evidence is static screen-direction prototype only. |
| Identify MVP scope | Required | Mandatory vs skeleton vs deferred split before deep coding. |
| Modular components | Required | Route groups plus enabled-module registry. |
| Extensibility | Required | New PH-EE capability adds route, nav item, API client, tests, docs. |
| Maintainability | Required | Component conventions, typed clients, test plan, setup docs. |
| Regression tests | Required | Unit, integration, E2E, manual validation plan. |
| GovStack/non-GovStack | Required | Deployment/module toggle model. |
| G2P | Skeleton unless expanded | Government G2P entry route. |
| P2G | Skeleton unless expanded | Government P2G entry route. |
| Vouchers | Required | Voucher management/import MVP path. |
| DFSP orchestration | Skeleton unless expanded | DFSP operations entry route. |
| Keycloak/RBAC | Required | Role adapter, protected routes, role-aware navigation. |
| Authenticated login | Required | Login route and guarded shell. |
| Reporting/dashboard | Required | Failure-rate cards, trend bars, filters. |
| Bulk transactions | Required | Transaction table, filters, detail panel. |
| Failure rates | Required | Failure dashboard grouped by reason/status/time. |

## Scope Split

Mandatory MVP:

- login and authenticated shell;
- role-aware navigation;
- bulk transaction list and detail;
- failure-rate dashboard;
- one voucher import/status flow.

Skeleton unless mentors expand:

- government G2P/P2G entry routes;
- DFSP entry route;
- module settings route.

Deferred:

- account mapper;
- full user management;
- advanced reporting;
- retry/reversal actions;
- full Angular parity.
