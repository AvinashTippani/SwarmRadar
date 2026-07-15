import React from "react";

function DetailPanel({ issue, onClose, onStatusChange }) {
  return (
    <div className="detail-overlay">
      <button className="detail-close" onClick={onClose}>
        &times;
      </button>

      <div className="detail-header">
        <div className="detail-sev">
          <span className={`sev-badge ${issue.severity}`}>{issue.severity}</span>
        </div>
        <div className="detail-title">{issue.title}</div>
      </div>

      <div className="detail-body">
        <div className="detail-field">
          <div className="detail-label">Customer</div>
          <div className="detail-value">{issue.customer}</div>
        </div>

        <div className="detail-field">
          <div className="detail-label">Tenant ID</div>
          <div className="detail-value">{issue.tenantId}</div>
        </div>

        <div className="detail-field">
          <div className="detail-label">Source</div>
          <div className="detail-value source-cell">
            <span className={`source-dot ${issue.source}`}></span>
            {issue.source}
          </div>
        </div>

        {issue.raisedBy && (
          <div className="detail-field">
            <div className="detail-label">Raised By</div>
            <div className="detail-value">{issue.raisedBy}</div>
          </div>
        )}

        <div className="detail-field">
          <div className="detail-label">Product Area</div>
          <div className="detail-value">{issue.productArea}</div>
        </div>

        <div className="detail-field">
          <div className="detail-label">Status</div>
          <div className="detail-value">
            <span className={`status-badge ${issue.status}`}>{issue.status}</span>
          </div>
        </div>

        {issue.mergedSources && (
          <div className="detail-dedup">
            De-duplicated from {issue.mergedSources} sources: {issue.source}, Slack
          </div>
        )}

        {issue.aiHypothesis && (
          <>
            <div className="ai-section" style={{ marginTop: 16 }}>
              <div className="ai-section-title">AI Root-Cause Hypothesis</div>
              <div className="confidence-bar-container">
                <span className="confidence-label">confidence</span>
                <div className="confidence-bar">
                  <div
                    className="confidence-fill"
                    style={{ width: `${issue.aiHypothesis.confidence}%` }}
                  ></div>
                </div>
                <span className="confidence-value">
                  {issue.aiHypothesis.confidence}%
                </span>
              </div>
              <div className="ai-description">
                {issue.aiHypothesis.description}
              </div>
              <div className="evidence-tags">
                {issue.aiHypothesis.evidence.map((e, i) => (
                  <span key={i} className="evidence-tag">
                    {e}
                  </span>
                ))}
              </div>
            </div>

            {issue.suggestedFix && (
              <div className="fix-section">
                <div className="ai-section-title">Suggested Fix</div>
                <div className="fix-description">{issue.suggestedFix}</div>
              </div>
            )}
          </>
        )}

        <div className="detail-field">
          <div className="detail-label">Suggested Owner</div>
          <div className="detail-value" style={{ fontWeight: 600 }}>
            {issue.suggestedOwner}
          </div>
        </div>
      </div>

      <div className="detail-actions">
        <button
          className="btn-assign"
          onClick={() => onStatusChange(issue.id, "Assigned")}
        >
          Assign to {issue.suggestedOwner}
        </button>
        <button className="btn-alert">Send alert</button>
        <button
          className="btn-resolve"
          onClick={() => onStatusChange(issue.id, "Resolved")}
        >
          Mark resolved
        </button>
      </div>
    </div>
  );
}

export default DetailPanel;
