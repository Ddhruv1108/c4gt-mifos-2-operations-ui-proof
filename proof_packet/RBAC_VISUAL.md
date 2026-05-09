# RBAC Visualization - Mifos #2

## Role-Navigation Matrix

| Module / Route | GOVERNMENT_OPERATOR | DFSP_OPERATOR | VOUCHER_OPERATOR | ADMIN_REPORTING |
|---|---|---|---|---|
| `/transactions` | ✅ View own | ✅ List + Detail | ✅ Import | ✅ All |
| `/transactions/{id}` | ✅ View | ✅ Detail | ✅ Detail | ✅ All |
| `/transactions/failures` | ❌ | ❌ | ❌ | ✅ Dashboard |
| `/voucher/import` | ❌ | ❌ | ✅ Import | ❌ |
| `/voucher/validate` | ❌ | ❌ | ✅ | ❌ |
| `/dfsp/ops` | ❌ | ✅ | ❌ | ❌ |
| `/reports` | ✅ Summary | ✅ Summary | ✅ Summary | ✅ Full |
| `/reports/export` | ❌ | ❌ | ❌ | ✅ |

## Visual Mock (ASCII)

```
+------------------------------------------+
|  Role Switcher: [GOVERNMENT_OPERATOR ▼]   |
+------------------------------------------+
|  [Dashboard]  [Transactions]  [Reports]|
|------------------------------------------|
|  Welcome, Government Operator           |
|  +-----------------------------+       |
|  | Transaction Summary         |       |
|  | This period: 156 txn       |       |
|  | Value: ₹4.2L             |       |
|  +-----------------------------+       |
+------------------------------------------+
```

With DFSP role:
```
+------------------------------------------+
|  Role Switcher: [DFSP_OPERATOR ▼]        |
+------------------------------------------+
|  [Dashboard] [Transactions] [DFSP Ops]   |
|  [Voucher]    [Reports]                |
|------------------------------------------|
|  Welcome, DFSP Operator               |
|  +-----------------------------+       |
|  | DFSP-Specific Dashboard     |       |
|  | Partner txn: 89          |       |
|  | Success rate: 94.3%      |       |
|  +-----------------------------+       |
+------------------------------------------+
```