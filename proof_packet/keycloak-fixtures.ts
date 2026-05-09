// RBAC test fixtures - NOT real credentials
interface MockKeycloakToken {
  sub: string;
  name: string;
  email: string;
  realm_access: { roles: string[] };
  resource_access: { 'ph-ee-operations': { roles: string[] } };
  organization_id?: string;
  dfsp_id?: string;
}

export const GOVERNMENT_OPERATOR: MockKeycloakToken = {
  sub: 'gov-operator-001',
  name: 'Rajesh Kumar',
  email: 'rajesh.kumar@gov.in',
  realm_access: { roles: ['government_operator', 'user'] },
  resource_access: { 'ph-ee-operations': { roles: ['government_operator'] } },
  organization_id: 'gov-haryana-001'
};

export const DFSP_OPERATOR: MockKeycloakToken = {
  sub: 'dfsp-operator-001',
  name: 'Priya Sharma',
  email: 'priya.sharma@bank.com',
  realm_access: { roles: ['dfsp_operator', 'user'] },
  resource_access: { 'ph-ee-operations': { roles: ['dfsp_operator'] } },
  dfsp_id: 'hdfc-bank-001'
};

export const VOUCHER_OPERATOR: MockKeycloakToken = {
  sub: 'voucher-operator-001',
  name: 'Amit Patel',
  email: 'amit.patel@gov.in',
  realm_access: { roles: ['voucher_operator', 'user'] },
  resource_access: { 'ph-ee-operations': { roles: ['voucher_operator'] } },
  organization_id: 'nsa-001'
};

export const ADMIN_REPORTING: MockKeycloakToken = {
  sub: 'admin-reporting-001',
  name: 'Sunita Devi',
  email: 'sunita.devi@gov.in',
  realm_access: { roles: ['admin', 'reporting_viewer', 'user'] },
  resource_access: { 'ph-ee-operations': { roles: ['admin', 'reporting_viewer'] } }
};

export const ALL_ROLES = [
  GOVERNMENT_OPERATOR,
  DFSP_OPERATOR,
  VOUCHER_OPERATOR,
  ADMIN_REPORTING
];

// Role-based navigation visibility
export const ROLE_NAV_MAP: Record<string, string[]> = {
  government_operator: [
    '/transactions',
    '/transactions/:id',
    '/reports/failures',
    '/government/g2p',
    '/government/p2g'
  ],
  dfsp_operator: [
    '/transactions',
    '/transactions/:id',
    '/reports/failures',
    '/dfsp/operations'
  ],
  voucher_operator: [
    '/transactions',
    '/transactions/:id',
    '/reports/failures',
    '/vouchers',
    '/vouchers/import'
  ],
  admin: [
    '/transactions',
    '/transactions/:id',
    '/reports/failures',
    '/government/g2p',
    '/government/p2g',
    '/dfsp/operations',
    '/vouchers',
    '/vouchers/import',
    '/settings/modules'
  ],
  reporting_viewer: [
    '/transactions',
    '/transactions/:id',
    '/reports/failures'
  ]
};

// UI display names per role
export const ROLE_DISPLAY_NAMES: Record<string, string> = {
  government_operator: 'Government Operator',
  dfsp_operator: 'DFSP Operator',
  voucher_operator: 'Voucher Operator',
  admin: 'Administrator',
  reporting_viewer: 'Reporting Viewer'
};