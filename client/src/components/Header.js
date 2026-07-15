import React from "react";

function Header({ stats, onSimulate }) {
  return (
    <header className="header">
      <div className="header-left">
        <div className="header-logo">SR</div>
        <div>
          <div className="header-title">SwarmRadar</div>
          <div className="header-subtitle">
            Customer issue command center · illustrative prototype (mock data)
          </div>
        </div>
      </div>
      <div className="header-right">
        <div className="sync-status">
          <span className="sync-dot"></span>
          {stats.sourcesSynced || "5 / 5"} sources synced · updated just now
        </div>
        <span className="bell-icon" role="img" aria-label="notifications">
          🔔
        </span>
        <button className="btn-simulate" onClick={onSimulate}>
          + Simulate new issue
        </button>
      </div>
    </header>
  );
}

export default Header;
