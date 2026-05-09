# Mifos #2 Proof Packet

Date: 2026-05-03

## Status

Proposal-facing proof packet. This is not an upstream implementation and not a public demo. It separates mi-fi/static proof from executable proof and covers issue understanding, workflow mapping, route/API/RBAC planning, and a UI direction for the C4GT proposal.

Publicity note: keep this proposal-facing/private before 2026-05-10 unless Rahul explicitly approves public release.

## Sources

- Issue: https://github.com/openMF/ph-ee-operations-web-react/issues/2
- New React repo: https://github.com/openMF/ph-ee-operations-web-react
- Existing Angular Operations Web repo: https://github.com/openMF/ph-ee-operations-web
- Angular README: https://github.com/openMF/ph-ee-operations-web/blob/dev/README.md
- Payment Hub EE docs: https://mifos.gitbook.io/docs/payment-hub-ee/overview

## Artifact Map

| Artifact | Claim it supports | Caveat |
| --- | --- | --- |
| `workflow-inventory.md` | Existing Angular app has payment hub, vouchers, visualizations, users, auth/core, and config surfaces that can drive MVP scope. | It is a source audit, not a full legacy parity test. |
| `mvp-route-map.md` | The React MVP can be bounded into routes for auth, transactions, reporting, government, DFSP, vouchers, and module settings. | Final route names should follow maintainer preference. |
| `rbac-contract.md` | Keycloak/RBAC can be handled through a role adapter and route/module guard layer. | Final role names need mentor confirmation. |
| `api-contract.md` | Frontend integration can use typed PH-EE service clients, filters, pagination, and centralized error states. | Endpoint names are proposal contracts unless source or mentors confirm exact routes. |
| `regression-test-plan.md` | Test coverage can start from first implementation milestone. | Exact test stack remains mentor-confirmed. |
| `mifi-prototype.html` | A reviewer can inspect the intended operations UX shape before code exists. | Static prototype only; no backend calls. |
| `runnable-react-shell/` | Buildable React mock screen set for role-nav, transaction list, failure dashboard, voucher status, and module toggles. | Mock-only surface: no router guards, no Keycloak, no PH-EE backend integration. |
| `01-shell-role-nav.png` | Shell, role nav, and module visibility proof. | Captured from local runnable/static proof; private proposal evidence. |
| `02-transactions-failed-filter.png` | Transaction list and failed-filter evidence. | Captured from local runnable/static proof; private proposal evidence. |
| `03-failure-dashboard.png` | Failure dashboard evidence. | Captured from local runnable/static proof; private proposal evidence. |
| `04-voucher-import-status.png` | Voucher import/status evidence. | Captured from local runnable/static proof; private proposal evidence. |
| `05-route-module-matrix.png` | Route/module matrix and deployment toggle evidence. | Captured from local runnable/static proof; private proposal evidence. |
| `lowfi-wireframes.html` | Low-fidelity design-research packet for shell, transactions, failures, vouchers, and module settings. | Early proof only; not final UI polish. |
| `wf-shell.png` / `wf-tx.png` / `wf-fail.png` / `wf-voucher.png` / `wf-modules.png` | Wireframe snapshots that show screen hierarchy and state coverage. | Early proof only; not final UI polish. |
| `maintainability-extension-plan.md` | Module-boundary and handoff rules for adding new PH-EE capabilities. | Proposal artifact; not a code contract. |

## Issue Coverage

| Issue requirement | Proof artifact |
| --- | --- |
| Figma / screen design research | Planned for Weeks 1-2; current evidence is a static screen-direction prototype, not a Figma file. |
| Identify MVP scope | `workflow-inventory.md`, `mvp-route-map.md` |
| Modular components | `mvp-route-map.md`, `rbac-contract.md` |
| Extensibility | `api-contract.md`, `mvp-route-map.md` |
| Maintainability | `regression-test-plan.md`, `api-contract.md` |
| Tests from start | `regression-test-plan.md` |
| GovStack and non-GovStack | `workflow-inventory.md`, `mvp-route-map.md` |
| G2P / P2G / vouchers | `workflow-inventory.md`, `mvp-route-map.md`, `mifi-prototype.html` |
| DFSP orchestration | `workflow-inventory.md`, `mvp-route-map.md`, `mifi-prototype.html` |
| Keycloak/RBAC | `rbac-contract.md` |
| Reporting/dashboard | `mifi-prototype.html`, `api-contract.md` |
| Bulk transactions and failure rates | `mifi-prototype.html`, `api-contract.md`, `regression-test-plan.md` |

## How To Inspect

1. Open `mifi-prototype.html` in a browser for static mi-fi flow.
2. Runnable mock proof:
   - `cd runnable-react-shell`
   - `npm install`
   - `npm run build` (verified: Vite built successfully and wrote `dist/index.html`, `dist/assets/index-LlutyfJs.css`, `dist/assets/index-D6K78zd4.js`)
   - `npm run dev` (expected: app on `http://127.0.0.1:4173`)
   - `node capture-screenshots.mjs` (expected: regenerates five `*.png` files)
   - direct folder: [`runnable-react-shell/`](runnable-react-shell/)
   - route evidence: [`mvp-route-map.md`](mvp-route-map.md) and `05-route-module-matrix.png`
3. Wireframe pack:
   - open `lowfi-wireframes.html`
   - inspect `wf-shell.png`, `wf-tx.png`, `wf-fail.png`, `wf-voucher.png`, and `wf-modules.png`

## Remaining Gaps

- Buildable React mock screen set exists locally (`runnable-react-shell/`) with build success.
- Screenshot pack exists locally and matches the proposal proof surfaces.
- Wireframe pack exists locally and shows screen hierarchy before final styling.
- No Figma file yet.
- No Keycloak realm integration proof yet.
- No live PH-EE API call yet.
- No regression suite yet.

These are proposal milestones, not completed claims.

<!-- C4GT_VISUAL_SCREENSHOTS_START -->
## Visual Proof Screenshots

Generated reviewer-facing PNGs. Runtime/prototype screenshots lead each project; architecture and proof tables remain supporting evidence. Prototype images do not expand the verified implementation boundary.

### Runtime proof: local React RBAC shell with role-aware navigation.

![Runtime proof: local React RBAC shell with role-aware navigation.](screenshots/runtime-rbac-shell.png)

Path: `screenshots/runtime-rbac-shell.png`

### RBAC matrix: roles vs visible modules.

![RBAC matrix: roles vs visible modules.](screenshots/rbac-role-nav-matrix.png)

Path: `screenshots/rbac-role-nav-matrix.png`

### Architecture: React shell, role guards, modules, fixture/API mode.

![Architecture: React shell, role guards, modules, fixture/API mode.](screenshots/operations-ui-architecture.png)

Path: `screenshots/operations-ui-architecture.png`
<!-- C4GT_VISUAL_SCREENSHOTS_END -->
