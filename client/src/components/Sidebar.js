import React from "react";

const NAV_ITEMS = [
  { id: "issues", label: "Issues", icon: "≡" },
  { id: "accounts", label: "Accounts", icon: "⌂", hasBadge: true },
  { id: "sources", label: "Sources", icon: "⊕" },
  { id: "settings", label: "Settings", icon: "⚙" },
];

function Sidebar({ activePage, onNavigate, redAccountCount }) {
  return (
    <nav className="sidebar">
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" stroke="#4F46E5" strokeWidth="2" />
            <circle cx="12" cy="12" r="4" fill="#4F46E5" />
            <line x1="12" y1="2" x2="12" y2="6" stroke="#4F46E5" strokeWidth="2" />
            <line x1="12" y1="18" x2="12" y2="22" stroke="#4F46E5" strokeWidth="2" />
            <line x1="2" y1="12" x2="6" y2="12" stroke="#4F46E5" strokeWidth="2" />
            <line x1="18" y1="12" x2="22" y2="12" stroke="#4F46E5" strokeWidth="2" />
          </svg>
        </div>
      </div>
      <ul className="sidebar-nav">
        {NAV_ITEMS.map((item) => (
          <li
            key={item.id}
            className={`sidebar-item ${activePage === item.id ? "active" : ""}`}
            onClick={() => onNavigate(item.id)}
          >
            <span className="sidebar-icon">{item.icon}</span>
            <span className="sidebar-label">{item.label}</span>
            {item.hasBadge && redAccountCount > 0 && (
              <span className="sidebar-badge">{redAccountCount}</span>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Sidebar;
