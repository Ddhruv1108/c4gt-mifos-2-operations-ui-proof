import React from 'react';
import { Outlet, Navigate, Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';

export const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
};

export const AppLayout = () => {
  const { logout } = useAuth();

  return (
    <div className="flex h-screen bg-gray-50">
      <aside className="w-64 bg-white border-r flex flex-col">
        <div className="p-4 border-b">
          <h2 className="text-xl font-bold">Mifos Ops</h2>
        </div>
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <Link to="/" className="block p-2 hover:bg-gray-100 rounded">Dashboard</Link>
          <Link to="/transactions" className="block p-2 hover:bg-gray-100 rounded">Transactions</Link>
          <Link to="/reports/failures" className="block p-2 hover:bg-gray-100 rounded">Failures Report</Link>
          <Link to="/government/g2p" className="block p-2 hover:bg-gray-100 rounded">G2P</Link>
          <Link to="/government/p2g" className="block p-2 hover:bg-gray-100 rounded">P2G</Link>
          <Link to="/dfsp/operations" className="block p-2 hover:bg-gray-100 rounded">DFSP Ops</Link>
          <Link to="/vouchers" className="block p-2 hover:bg-gray-100 rounded">Vouchers</Link>
          <Link to="/vouchers/import" className="block p-2 hover:bg-gray-100 rounded">Voucher Import</Link>
          <Link to="/settings/modules" className="block p-2 hover:bg-gray-100 rounded">Settings</Link>
        </nav>
        <div className="p-4 border-t">
          <Button variant="outline" className="w-full" onClick={logout}>Logout</Button>
        </div>
      </aside>
      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
};
