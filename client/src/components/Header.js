import React from "react";

function Header({ stats, onSimulate }) {
  return (
    <header className="header">
      <div className="header-left">
        <div className="header-title-group">
          <div className="header-title">SwarmRadar</div>
          <div className="header-subtitle">Customer issue command center</div>
        </div>
        <div className="header-product-badge">
          WEM <span className="chevron">▾</span>
        </div>
      </div>
      <div className="header-right">
        <div className="sync-status">
          <span className="sync-dot"></span>
          {stats.sourcesSynced || "5 / 5"} sources synced
        </div>
        <div className="header-notifications">
          <span className="bell-icon" role="img" aria-label="notifications">🔔</span>
          <span className="notif-badge">3</span>
        </div>
        <div className="header-avatar">AK</div>
        <button className="btn-simulate" onClick={onSimulate}>
          + Simulate new issue
        </button>
      </div>
    </header>
  );
}

export default Header;
