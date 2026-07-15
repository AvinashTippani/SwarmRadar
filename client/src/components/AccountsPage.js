import React from "react";

function AccountsPage({ accounts }) {
  const healthColor = (sev) => {
    if (sev === "P1") return { bg: "#FEF2F2", color: "#DC2626", label: "Red", border: "#FECACA" };
    if (sev === "P2") return { bg: "#FFFBEB", color: "#D97706", label: "Yellow", border: "#FDE68A" };
    return { bg: "#F0FDF4", color: "#16A34A", label: "Green", border: "#BBF7D0" };
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Accounts</h1>
          <p className="page-description">Customer health overview — sorted by severity</p>
        </div>
      </div>

      <div className="accounts-summary">
        <div className="account-summary-card red">
          <div className="account-summary-value">{accounts.filter((a) => a.worstSeverity === "P1").length}</div>
          <div className="account-summary-label">Red Accounts</div>
        </div>
        <div className="account-summary-card yellow">
          <div className="account-summary-value">{accounts.filter((a) => a.worstSeverity === "P2").length}</div>
          <div className="account-summary-label">Yellow Accounts</div>
        </div>
        <div className="account-summary-card green">
          <div className="account-summary-value">{accounts.filter((a) => a.worstSeverity === "P3").length}</div>
          <div className="account-summary-label">Green Accounts</div>
        </div>
        <div className="account-summary-card total">
          <div className="account-summary-value">{accounts.length}</div>
          <div className="account-summary-label">Total Accounts</div>
        </div>
      </div>

      <table className="issues-table">
        <thead>
          <tr>
            <th>Health</th>
            <th>Customer</th>
            <th>Tenant ID</th>
            <th>Open Issues</th>
            <th>Worst Severity</th>
            <th>Top Issue</th>
          </tr>
        </thead>
        <tbody>
          {accounts.map((account) => {
            const health = healthColor(account.worstSeverity);
            const topIssue = account.issues.sort(
              (a, b) => a.severity.localeCompare(b.severity)
            )[0];
            return (
              <tr key={account.tenantId}>
                <td>
                  <span
                    className="health-badge"
                    style={{
                      background: health.bg,
                      color: health.color,
                      border: `1px solid ${health.border}`,
                    }}
                  >
                    {health.label}
                  </span>
                </td>
                <td>
                  <div className="customer-name">{account.customer}</div>
                </td>
                <td>
                  <div className="tenant-id" style={{ color: "#374151" }}>{account.tenantId}</div>
                </td>
                <td>
                  <span style={{ fontWeight: 600 }}>{account.issues.length}</span>
                </td>
                <td>
                  <span className={`sev-badge ${account.worstSeverity}`}>
                    {account.worstSeverity}
                  </span>
                </td>
                <td>
                  <div className="issue-title" style={{ fontSize: 13 }}>
                    {topIssue?.title || "—"}
                  </div>
                </td>
              </tr>
            );
          })}
          {accounts.length === 0 && (
            <tr>
              <td colSpan="6" style={{ textAlign: "center", padding: "40px", color: "#9ca3af" }}>
                No accounts with open issues.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default AccountsPage;
