# First Upstream PR Path — Mifos #2

## Target Repo

`ph-ee-operations-web-react` — the React-based operations dashboard

## First PR: "Add RBAC context and fixture-mode auth client"

### Files to Create/Modify

| File | Action | Purpose |
|------|--------|---------|
| `src/lib/auth/fixture-client.ts` | CREATE | Mock API client with hardcoded users/roles |
| `src/lib/auth/rbac-context.tsx` | CREATE | React context for role-based access |
| `src/lib/auth/index.ts` | CREATE | Barrel export |
| `src/App.tsx` | MODIFY | Wrap with RBACProvider, add fixture mode flag |
| `src/pages/Dashboard.tsx` | MODIFY | Add role-based content check |
| `src/components/layout/AppLayout.tsx` | MODIFY | Add role-based nav filtering |

### Fixture-Mode API Client Contract

```typescript
// src/lib/auth/fixture-client.ts

interface FixtureUser {
  id: string;
  username: string;
  role: 'admin' | 'operator' | 'viewer';
  permissions: string[];
}

const FIXTURE_USERS: Record<string, FixtureUser> = {
  'admin': {
    id: 'fixture-admin-001',
    username: 'admin',
    role: 'admin',
    permissions: ['*'],
  },
  'operator': {
    id: 'fixture-operator-001',
    username: 'operator',
    role: 'operator',
    permissions: ['transactions:read', 'transactions:write', 'vouchers:read'],
  },
  'viewer': {
    id: 'fixture-viewer-001',
    username: 'viewer',
    role: 'viewer',
    permissions: ['transactions:read', 'reports:read'],
  },
};

export function loginWithFixture(username: string): Promise<FixtureUser> {
  const user = FIXTURE_USERS[username];
  if (!user) {
    throw new Error(`Fixture user "${username}" not found`);
  }
  // Simulate network delay
  return new Promise((resolve) => setTimeout(() => resolve(user), 300));
}

export function fetchWithFixtureAuth(token: string, endpoint: string): Promise<any> {
  // Return mock data for each endpoint
  const fixtures: Record<string, any> = {
    '/api/v1/transactions': { content: [], totalElements: 0, totalPages: 0 },
    '/api/v1/vouchers': { content: [], totalElements: 0 },
    '/api/v1/reports/failures': { failures: [] },
  };
  return new Promise((resolve) => 
    setTimeout(() => resolve(fixtures[endpoint] || {}), 200)
  );
}
```

### RBAC Context

```typescript
// src/lib/auth/rbac-context.tsx
import { createContext, useContext, useState, ReactNode } from 'react';
import type { FixtureUser } from './fixture-client';

interface RBACContextValue {
  user: FixtureUser | null;
  isAuthenticated: boolean;
  hasPermission: (permission: string) => boolean;
  login: (username: string) => Promise<void>;
  logout: () => void;
  isFixtureMode: boolean;
}

const RBACContext = createContext<RBACContextValue | null>(null);

export function RBACProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<FixtureUser | null>(null);
  const isFixtureMode = true; // Hardcoded for first PR

  const hasPermission = (permission: string) => {
    if (!user) return false;
    if (user.permissions.includes('*')) return true;
    return user.permissions.includes(permission);
  };

  return (
    <RBACContext.Provider value={{ user, isAuthenticated: !!user, hasPermission, isFixtureMode }}>
      {children}
    </RBACContext.Provider>
  );
}

export const useRBAC = () => {
  const ctx = useContext(RBACContext);
  if (!ctx) throw new Error('useRBAC must be used within RBACProvider');
  return ctx;
};
```

## What This PR Does NOT Include

- ❌ Live Keycloak integration (deferred to Phase 2)
- ❌ Real API calls to payment gateway
- ❌ Full RBAC permission matrix
- ✅ Working React app with mocked auth flow

## Next PR (Phase 2)

- Replace `fixture-client.ts` with real Keycloak client
- Add environment variable to toggle fixture/live mode
- Wire real API endpoints

## Why This Order

1. **Proof of concept first** — shows the RBAC architecture works
2. **No external dependencies** — Keycloak setup is complex, avoid blocking
3. **Easy to review** — small, self-contained PR with clear scope
4. **Reversible** — fixture mode can be toggled off once live auth lands