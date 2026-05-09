import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from '@/context/AuthContext';
import { AppLayout, ProtectedRoute } from '@/components/layout/AppLayout';

import { Login } from '@/pages/Login';
import { Dashboard } from '@/pages/Dashboard';
import { TransactionList } from '@/pages/transactions/TransactionList';
import { TransactionDetail } from '@/pages/transactions/TransactionDetail';
import { FailuresReport } from '@/pages/reports/FailuresReport';
import { G2P } from '@/pages/government/G2P';
import { P2G } from '@/pages/government/P2G';
import { DfspOperations } from '@/pages/dfsp/DfspOperations';
import { Vouchers } from '@/pages/vouchers/Vouchers';
import { VouchersImport } from '@/pages/vouchers/VouchersImport';
import { Modules } from '@/pages/settings/Modules';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <AppLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="transactions" element={<TransactionList />} />
            <Route path="transactions/:id" element={<TransactionDetail />} />
            <Route path="reports/failures" element={<FailuresReport />} />
            <Route path="government/g2p" element={<G2P />} />
            <Route path="government/p2g" element={<P2G />} />
            <Route path="dfsp/operations" element={<DfspOperations />} />
            <Route path="vouchers" element={<Vouchers />} />
            <Route path="vouchers/import" element={<VouchersImport />} />
            <Route path="settings/modules" element={<Modules />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
