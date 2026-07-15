import React from "react";

function StatsBar({ stats }) {
  return (
    <div className="stats-bar">
      <div className="stat-card">
        <div className="stat-label">Open issues</div>
        <div className="stat-value">{stats.openIssues ?? "—"}</div>
      </div>
      <div className="stat-card">
        <div className="stat-label">Red accounts (P1)</div>
        <div className="stat-value danger">{stats.redAccounts ?? "—"}</div>
      </div>
      <div className="stat-card">
        <div className="stat-label">New / untriaged</div>
        <div className="stat-value">{stats.newUntriaged ?? "—"}</div>
      </div>
      <div className="stat-card">
        <div className="stat-label">Sources synced</div>
        <div className="stat-value">
          {stats.sourcesSynced ? (
            <>
              {stats.sourcesSynced.split(" / ")[0]}
              <span className="stat-suffix"> / {stats.sourcesSynced.split(" / ")[1]}</span>
            </>
          ) : "—"}
        </div>
      </div>
      <div className="stat-card">
        <div className="stat-label">Avg time to alert</div>
        <div className="stat-value">
          8<span className="stat-suffix">s</span>
        </div>
      </div>
    </div>
  );
}

export default StatsBar;
