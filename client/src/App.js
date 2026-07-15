import React, { useState, useEffect, useCallback } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import StatsBar from "./components/StatsBar";
import FiltersBar from "./components/FiltersBar";
import IssuesTable from "./components/IssuesTable";
import DetailPanel from "./components/DetailPanel";
import AccountsPage from "./components/AccountsPage";
import SourcesPage from "./components/SourcesPage";
import SettingsPage from "./components/SettingsPage";
import Toast from "./components/Toast";
import "./styles/App.css";

const API_BASE = "/api";

function App() {
  const [issues, setIssues] = useState([]);
  const [stats, setStats] = useState({});
  const [selectedIssue, setSelectedIssue] = useState(null);
  const [filters, setFilters] = useState({ severity: [], source: [], search: "" });
  const [toast, setToast] = useState(null);
  const [activePage, setActivePage] = useState("issues");

  const fetchIssues = useCallback(async () => {
    const params = new URLSearchParams();
    if (filters.severity.length) params.set("severity", filters.severity.join(","));
    if (filters.source.length) params.set("source", filters.source.join(","));
    if (filters.search) params.set("search", filters.search);

    try {
      const res = await fetch(`${API_BASE}/issues?${params}`);
      const data = await res.json();
      setIssues(data);
    } catch (e) {
      console.error("Failed to fetch issues", e);
    }
  }, [filters]);

  const fetchStats = async () => {
    try {
      const res = await fetch(`${API_BASE}/issues/stats`);
      const data = await res.json();
      setStats(data);
    } catch (e) {
      console.error("Failed to fetch stats", e);
    }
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

  // Compute accounts data from issues
  const accounts = React.useMemo(() => {
    const map = {};
    issues.forEach((issue) => {
      if (!map[issue.tenantId]) {
        map[issue.tenantId] = {
          customer: issue.customer,
          tenantId: issue.tenantId,
          issues: [],
          worstSeverity: "P3",
        };
      }
      map[issue.tenantId].issues.push(issue);
      if (issue.severity === "P1") map[issue.tenantId].worstSeverity = "P1";
      else if (issue.severity === "P2" && map[issue.tenantId].worstSeverity !== "P1")
        map[issue.tenantId].worstSeverity = "P2";
    });
    return Object.values(map).sort((a, b) => {
      const order = { P1: 0, P2: 1, P3: 2 };
      return order[a.worstSeverity] - order[b.worstSeverity];
    });
  }, [issues]);

  // Compute sources data from issues
  const sources = React.useMemo(() => {
    const sourceNames = ["Salesforce", "AWS", "Teams", "Email", "Slack"];
    return sourceNames.map((name) => {
      const sourceIssues = issues.filter((i) => i.source === name);
      return {
        name,
        connected: true,
        issueCount: sourceIssues.length,
        lastSynced: "2 min ago",
        status: "Healthy",
      };
    });
  }, [issues]);

  const redAccountCount = accounts.filter((a) => a.worstSeverity === "P1").length;

  const renderPage = () => {
    switch (activePage) {
      case "accounts":
        return <AccountsPage accounts={accounts} />;
      case "sources":
        return <SourcesPage sources={sources} />;
      case "settings":
        return <SettingsPage />;
      default:
        return (
          <>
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
          </>
        );
    }
  };

  return (
    <div className="app">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
        redAccountCount={redAccountCount}
      />
      <div className="main-content">
        <Header stats={stats} onSimulate={handleSimulate} />
        <div className="page-content">
          {renderPage()}
        </div>
      </div>
      {selectedIssue && activePage === "issues" && (
        <DetailPanel
          issue={selectedIssue}
          onClose={() => setSelectedIssue(null)}
          onStatusChange={handleStatusChange}
        />
      )}
      {toast && <Toast message={toast.message} type={toast.type} />}
    </div>
  );
}

export default App;
