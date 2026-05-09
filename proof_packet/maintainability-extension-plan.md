# Maintainability And Extension Plan

## Goal

Keep the React Operations UI easy to extend without letting feature work spread across the whole codebase.

## Module Boundaries

- `shell`: auth gate, navigation, module registry, tenant context.
- `transactions`: list, detail, filters, failure states.
- `reports`: failure-rate dashboard and summary views.
- `vouchers`: import, status, row-level failure handling.
- `government`: G2P and P2G entry points, kept thin unless expanded.
- `dfsp`: DFSP entry points, kept thin unless expanded.
- `settings`: module toggles and deployment profile checks.

## Add-A-Capability Flow

1. Add a route and nav entry only if the capability is user-visible.
2. Add one typed API client or fixture contract for the new backend shape.
3. Add a page-level state model for loading, empty, partial, forbidden, and service-down states.
4. Add one focused unit test for the view model.
5. Add one integration or E2E path for the user journey.
6. Update the proof packet README and proposal evidence index if the capability is part of the submission surface.

## Handoff Rules

- No page calls raw backend URLs directly.
- No module imports another module's page internals.
- Shared auth and config stay in shell-level helpers.
- Any new capability lands with setup notes and test notes, not just UI code.

## What This Proves

This is the concrete version of the proposal's maintainability story. It shows how a new PH-EE capability gets added without turning the app into a pile of one-off screens.
