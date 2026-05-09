# RBAC Contract

## Purpose

Define a small Keycloak-to-UI role adapter for the proposal. This is a planned contract, not proof that RBAC is integrated.

## Flow

```text
Keycloak token claims
  -> normalize into PH-EE UI roles
  -> map roles to enabled modules/routes
  -> hide navigation
  -> guard direct route access
```

## Illustrative Roles (Pending Mentor Confirmation)

| Role | Scope |
| --- | --- |
| `admin` | All modules, module settings, reporting, users where included. |
| `government_operator` | Government G2P/P2G workflows and shared transaction reporting. |
| `dfsp_operator` | DFSP operations and shared transaction reporting. |
| `voucher_operator` | Voucher management/import and voucher-related status views. |
Mentor caveat: these role names and claim mappings are illustrative. Final role names should follow maintainer guidance.

## Route Access Matrix

| Route | admin | government_operator | dfsp_operator | voucher_operator |
| --- | --- | --- | --- | --- |
| `/` | yes | yes | yes | yes |
| `/transactions` | yes | yes | yes | yes |
| `/transactions/:id` | yes | yes | yes | yes |
| `/reports/failures` | yes | yes | yes | yes |
| `/government/g2p` | yes | yes | no | no |
| `/government/p2g` | yes | yes | no | no |
| `/dfsp/operations` | yes | no | yes | no |
| `/vouchers` | yes | no | no | yes |
| `/vouchers/import` | yes | no | no | yes |
| `/settings/modules` | yes | no | no | no |

## Access Behavior

- No token: redirect to `/login`.
- Invalid token: show session expired and return to login.
- Valid token, missing role: show forbidden state and log UI-safe error.
- Route disabled by deployment module setting: show not available state.
- Direct route access must use same guard as navigation visibility.

## Tests

- unauthenticated redirect;
- admin sees all MVP modules;
- government operator sees G2P/P2G, not DFSP settings;
- DFSP operator sees DFSP operations, not voucher import;
- voucher operator sees voucher import, not government routes;
