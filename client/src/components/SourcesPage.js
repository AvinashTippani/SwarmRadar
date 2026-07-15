import React from "react";

const SOURCE_CONFIG = {
  Salesforce: { color: "#0EA5E9", icon: "☁", description: "CRM cases and escalations" },
  AWS: { color: "#F59E0B", icon: "⬡", description: "AWS support cases and tickets" },
  Teams: { color: "#6366F1", icon: "💬", description: "Microsoft Teams channels and messages" },
  Email: { color: "#22C55E", icon: "✉", description: "Email threads and support inbox" },
  Slack: { color: "#E11D48", icon: "#", description: "Slack channels and threads" },
};

function SourcesPage({ sources }) {
  const connectedCount = sources.filter((s) => s.connected).length;

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Sources</h1>
          <p className="page-description">Connected data sources feeding into SwarmRadar</p>
        </div>
      </div>

      <div className="accounts-summary">
        <div className="account-summary-card green">
          <div className="account-summary-value">{connectedCount}</div>
          <div className="account-summary-label">Connected</div>
        </div>
        <div className="account-summary-card total">
          <div className="account-summary-value">{sources.length}</div>
          <div className="account-summary-label">Total Sources</div>
        </div>
        <div className="account-summary-card total">
          <div className="account-summary-value">
            {sources.reduce((sum, s) => sum + s.issueCount, 0)}
          </div>
          <div className="account-summary-label">Total Issues</div>
        </div>
      </div>

      <div className="sources-grid">
        {sources.map((source) => {
          const config = SOURCE_CONFIG[source.name] || {};
          return (
            <div key={source.name} className="source-card">
              <div className="source-card-header">
                <div className="source-card-icon" style={{ background: config.color }}>
                  {config.icon}
                </div>
                <div>
                  <div className="source-card-name">{source.name}</div>
                  <div className="source-card-desc">{config.description}</div>
                </div>
              </div>
              <div className="source-card-stats">
                <div className="source-stat">
                  <div className="source-stat-value">{source.issueCount}</div>
                  <div className="source-stat-label">Open Issues</div>
                </div>
                <div className="source-stat">
                  <div className="source-stat-value">{source.lastSynced}</div>
                  <div className="source-stat-label">Last Synced</div>
                </div>
              </div>
              <div className="source-card-footer">
                <span className="source-status-badge connected">
                  <span className="sync-dot"></span>
                  {source.status}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default SourcesPage;
