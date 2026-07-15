import React, { useState } from "react";

function SettingsPage() {
  const [webhookUrl, setWebhookUrl] = useState("");
  const [alertOn, setAlertOn] = useState({ p1: true, p2: true, p3: false });
  const [channels, setChannels] = useState({ teams: true, email: true, slack: false });

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Settings</h1>
          <p className="page-description">Configure alerts, webhooks, and team preferences</p>
        </div>
      </div>

      <div className="settings-grid">
        <div className="settings-section">
          <h2 className="settings-section-title">Webhook Configuration</h2>
          <p className="settings-section-desc">
            Set up a webhook to receive real-time alerts when new issues land.
          </p>
          <div className="settings-field">
            <label className="settings-label">Webhook URL</label>
            <input
              type="text"
              className="settings-input"
              placeholder="https://hooks.example.com/swarmradar"
              value={webhookUrl}
              onChange={(e) => setWebhookUrl(e.target.value)}
            />
          </div>
          <button className="btn-assign" style={{ marginTop: 12, width: "auto" }}>
            Test Webhook
          </button>
        </div>

        <div className="settings-section">
          <h2 className="settings-section-title">Alert Preferences</h2>
          <p className="settings-section-desc">
            Choose which severity levels trigger alerts.
          </p>
          <div className="settings-toggles">
            {[
              { key: "p1", label: "P1 — Critical", desc: "Red accounts, production-down" },
              { key: "p2", label: "P2 — High", desc: "Significant customer impact" },
              { key: "p3", label: "P3 — Medium", desc: "Minor issues, low impact" },
            ].map((item) => (
              <div key={item.key} className="settings-toggle-row">
                <div>
                  <div className="settings-toggle-label">{item.label}</div>
                  <div className="settings-toggle-desc">{item.desc}</div>
                </div>
                <label className="toggle">
                  <input
                    type="checkbox"
                    checked={alertOn[item.key]}
                    onChange={() =>
                      setAlertOn((prev) => ({ ...prev, [item.key]: !prev[item.key] }))
                    }
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
            ))}
          </div>
        </div>

        <div className="settings-section">
          <h2 className="settings-section-title">Notification Channels</h2>
          <p className="settings-section-desc">
            Where should SwarmRadar send alerts?
          </p>
          <div className="settings-toggles">
            {[
              { key: "teams", label: "Microsoft Teams", desc: "Post to a Teams channel" },
              { key: "email", label: "Email", desc: "Send email digest" },
              { key: "slack", label: "Slack", desc: "Post to a Slack channel (requires auth)" },
            ].map((item) => (
              <div key={item.key} className="settings-toggle-row">
                <div>
                  <div className="settings-toggle-label">{item.label}</div>
                  <div className="settings-toggle-desc">{item.desc}</div>
                </div>
                <label className="toggle">
                  <input
                    type="checkbox"
                    checked={channels[item.key]}
                    onChange={() =>
                      setChannels((prev) => ({ ...prev, [item.key]: !prev[item.key] }))
                    }
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
            ))}
          </div>
        </div>

        <div className="settings-section">
          <h2 className="settings-section-title">Team Management</h2>
          <p className="settings-section-desc">
            Teams that issues can be routed to.
          </p>
          <div className="team-list">
            {[
              "Agent-Copilot team",
              "Evaluations team",
              "Integrations team",
              "New Analytics team",
              "Knowledge team",
              "Voice team",
              "Routing team",
              "Platform team",
            ].map((team) => (
              <div key={team} className="team-row">
                <span className="owner-avatar" style={{ background: "#4F46E5" }}>
                  {team.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                </span>
                <span>{team}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default SettingsPage;
