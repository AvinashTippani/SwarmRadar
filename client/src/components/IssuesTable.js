import React from "react";

const AVATAR_COLORS = {
  "Agent-Copilot team": "#4F46E5",
  "Evaluations team": "#0891B2",
  "Integrations team": "#059669",
  "New Analytics team": "#D97706",
  "Knowledge team": "#7C3AED",
  "Voice team": "#DC2626",
  "Routing team": "#2563EB",
  "Platform team": "#475569",
};

function getInitials(name) {
  return name
    .split(" ")
    .filter((w) => w[0] && w[0] === w[0].toUpperCase())
    .map((w) => w[0])
    .slice(0, 2)
    .join("");
}

function IssuesTable({ issues, selectedId, onSelect }) {
  return (
    <div className="issues-table-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Issues</h1>
          <p className="page-description">Active incidents and customer-reported problems</p>
        </div>
        <div className="page-actions">
          <button className="btn-secondary">⊞ Columns</button>
          <button className="btn-secondary">↓ Export</button>
        </div>
      </div>
      <table className="issues-table">
        <thead>
          <tr>
            <th>Sev</th>
            <th>Issue</th>
            <th>Customer / Tenant</th>
            <th>Source</th>
            <th>Suggested Owner</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {issues.map((issue) => (
            <tr
              key={issue.id}
              className={selectedId === issue.id ? "selected" : ""}
              onClick={() => onSelect(issue)}
            >
              <td>
                <span className={`sev-badge ${issue.severity}`}>
                  {issue.severity}
                </span>
              </td>
              <td>
                <div className="issue-title">{issue.title}</div>
                <div className="issue-meta">
                  <span className="issue-tag">{issue.productArea}</span>
                  {issue.mergedSources && (
                    <span className="issue-tag merged">
                      merged · {issue.mergedSources} sources
                    </span>
                  )}
                  <span>{issue.age}</span>
                </div>
              </td>
              <td>
                <div className="customer-name">{issue.customer}</div>
                <div className="tenant-id">{issue.tenantId}</div>
              </td>
              <td>
                <div className="source-cell">
                  <span className={`source-dot ${issue.source}`}></span>
                  {issue.source}
                </div>
              </td>
              <td>
                <div className="owner-cell">
                  <span
                    className="owner-avatar"
                    style={{ background: AVATAR_COLORS[issue.suggestedOwner] || "#6B7280" }}
                  >
                    {getInitials(issue.suggestedOwner)}
                  </span>
                  {issue.suggestedOwner}
                </div>
              </td>
              <td>
                <span className={`status-badge ${issue.status}`}>
                  {issue.status}
                </span>
              </td>
            </tr>
          ))}
          {issues.length === 0 && (
            <tr>
              <td colSpan="6" style={{ textAlign: "center", padding: "40px", color: "#9ca3af" }}>
                No issues match the current filters.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default IssuesTable;
