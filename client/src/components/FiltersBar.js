import React from "react";

const SEV_FILTERS = ["P1", "P2", "P3"];
const SOURCE_FILTERS = ["Salesforce", "AWS", "Teams", "Email", "Slack"];

function FiltersBar({ filters, onToggleFilter, onSearchChange }) {
  return (
    <div className="filters-bar">
      <input
        className="search-input"
        type="text"
        placeholder="Search issue, customer, or tenant ID..."
        value={filters.search}
        onChange={(e) => onSearchChange(e.target.value)}
      />
      {SEV_FILTERS.map((s) => (
        <button
          key={s}
          className={`filter-chip ${filters.severity.includes(s) ? "active" : ""}`}
          onClick={() => onToggleFilter("severity", s)}
        >
          {s}
        </button>
      ))}
      {SOURCE_FILTERS.map((s) => (
        <button
          key={s}
          className={`filter-chip ${filters.source.includes(s) ? "active" : ""}`}
          onClick={() => onToggleFilter("source", s)}
        >
          {s}
        </button>
      ))}
    </div>
  );
}

export default FiltersBar;
