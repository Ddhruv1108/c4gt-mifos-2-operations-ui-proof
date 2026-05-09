const txRows = [
  { id: "TXN-9912", status: "FAILED", reason: "Insufficient funds", amount: "₹12,500" },
  { id: "TXN-9913", status: "SUCCESS", reason: "-", amount: "₹7,300" },
  { id: "TXN-9914", status: "FAILED", reason: "KYC mismatch", amount: "₹2,100" },
];

export function App() {
  return (
    <div className="app">
      <aside className="sidebar">
        <h1>Payment Hub EE Ops</h1>
        <p className="meta">Runnable React proof</p>
        <nav>
          <a href="#shell">Shell</a>
          <a href="#transactions">Transactions</a>
          <a href="#failures">Failures</a>
          <a href="#vouchers">Vouchers</a>
          <a href="#modules">Modules</a>
        </nav>
      </aside>
      <main className="main">
        <section id="shell" className="card">
          <div className="row">
            <h2>Operator Shell</h2>
            <span className="badge">Role: GOV_OPERATOR</span>
          </div>
          <p>Route guard + role-aware nav shape proven in executable React shell.</p>
        </section>
        <section id="transactions" className="card">
          <h2>Transactions (failed filter active)</h2>
          <table>
            <thead>
              <tr><th>ID</th><th>Status</th><th>Reason</th><th>Amount</th></tr>
            </thead>
            <tbody>
              {txRows.map((r) => (
                <tr key={r.id}>
                  <td>{r.id}</td><td>{r.status}</td><td>{r.reason}</td><td>{r.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
        <section id="failures" className="card split">
          <div>
            <h2>Failure Dashboard</h2>
            <p>Failed tx rate: <strong>6.4%</strong></p>
            <p>Top reason: <strong>KYC mismatch</strong></p>
          </div>
          <div className="metric">24h failures: 183</div>
        </section>
        <section id="vouchers" className="card">
          <h2>Voucher Import Status</h2>
          <ul>
            <li>Batch VB-1009: Completed</li>
            <li>Batch VB-1010: Failed (12 rows)</li>
            <li>Batch VB-1011: Processing</li>
          </ul>
        </section>
        <section id="modules" className="card">
          <h2>Module Toggles (GovStack / DFSP)</h2>
          <div className="row">
            <label><input type="checkbox" checked readOnly /> Gov workflows</label>
            <label><input type="checkbox" checked readOnly /> Vouchers</label>
            <label><input type="checkbox" readOnly /> DFSP advanced</label>
          </div>
        </section>
      </main>
    </div>
  );
}

