import React from "react";

function IssuesTable({ issues, selectedId, onSelect }) {
  return (
    <div className="issues-table-container">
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
              <td>{issue.suggestedOwner}</td>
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
