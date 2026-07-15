import React, { useState, useEffect, useCallback } from "react";
import Header from "./components/Header";
import StatsBar from "./components/StatsBar";
import FiltersBar from "./components/FiltersBar";
import IssuesTable from "./components/IssuesTable";
import DetailPanel from "./components/DetailPanel";
import Toast from "./components/Toast";
import "./styles/App.css";

const API_BASE = process.env.REACT_APP_API_URL || "/api";

function App() {
  const [issues, setIssues] = useState([]);
  const [stats, setStats] = useState({});
  const [selectedIssue, setSelectedIssue] = useState(null);
  const [filters, setFilters] = useState({ severity: [], source: [], search: "" });
  const [toast, setToast] = useState(null);

  const fetchIssues = useCallback(async () => {
    const params = new URLSearchParams();
    if (filters.severity.length) params.set("severity", filters.severity.join(","));
    if (filters.source.length) params.set("source", filters.source.join(","));
    if (filters.search) params.set("search", filters.search);

    const res = await fetch(`${API_BASE}/issues?${params}`);
    const data = await res.json();
    setIssues(data);
  }, [filters]);

  const fetchStats = async () => {
    const res = await fetch(`${API_BASE}/issues/stats`);
    const data = await res.json();
    setStats(data);
  };

  useEffect(() => {
    fetchIssues();
    fetchStats();
  }, [fetchIssues]);

  const handleSimulate = async () => {
    const res = await fetch(`${API_BASE}/issues/simulate`, { method: "POST" });
    const newIssue = await res.json();
    showToast(`New ${newIssue.severity} issue: ${newIssue.title}`, "info");
    fetchIssues();
    fetchStats();
  };

  const handleStatusChange = async (id, status) => {
    await fetch(`${API_BASE}/issues/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    showToast(`Issue marked as ${status}`, "success");
    fetchIssues();
    fetchStats();
    if (status === "Resolved") setSelectedIssue(null);
  };

  const showToast = (message, type) => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const toggleFilter = (type, value) => {
    setFilters((prev) => {
      const list = prev[type];
      const next = list.includes(value)
        ? list.filter((v) => v !== value)
        : [...list, value];
      return { ...prev, [type]: next };
    });
  };

  return (
    <div className="app">
      <Header
        stats={stats}
        onSimulate={handleSimulate}
      />
      <StatsBar stats={stats} />
      <FiltersBar
        filters={filters}
        onToggleFilter={toggleFilter}
        onSearchChange={(q) => setFilters((p) => ({ ...p, search: q }))}
      />
      <IssuesTable
        issues={issues}
        selectedId={selectedIssue?.id}
        onSelect={setSelectedIssue}
      />
      {selectedIssue && (
        <DetailPanel
          issue={selectedIssue}
          onClose={() => setSelectedIssue(null)}
          onStatusChange={handleStatusChange}
        />
      )}
      {toast && <Toast message={toast.message} type={toast.type} />}
      <div className="footer">
        Prototype with mock data. Click any row to see the AI root-cause, suggested owner, and fix.
        Use "Simulate new issue" to see the live alert.
      </div>
    </div>
  );
}

export default App;
