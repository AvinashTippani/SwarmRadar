const { v4: uuidv4 } = require("uuid");

// In-memory store (resets on cold start — fine for prototype)
const issuesData = [
  {
    id: "i1",
    severity: "P1",
    title: "Copilot suggestions not loading during live calls",
    productArea: "Copilot",
    mergedSources: 2,
    age: "2h",
    customer: "Blue Stream",
    tenantId: "BSTREAM-4471",
    source: "Salesforce",
    suggestedOwner: "Agent-Copilot team",
    status: "New",
    raisedBy: "Brett C. (CSM)",
    aiHypothesis: {
      confidence: 82,
      description:
        "Suggestion endpoint latency spiked after the latest release deploy; requests time out and return empty. Matches the empty-result pattern in internal ticket.",
      evidence: ["internal ticket", "the latest release deploy log", "Slack #blue-stream"],
    },
    suggestedFix:
      "Roll back the suggestion-timeout config to the pre-latest-release value and return an explicit timeout error instead of an empty response.",
  },
  {
    id: "i2",
    severity: "P1",
    title: "Evaluation dashboard intermittently shows empty results",
    productArea: "AI Agent Evaluations",
    mergedSources: null,
    age: "3h",
    customer: "Cordova Bank",
    tenantId: "CRDV-5560",
    source: "AWS",
    suggestedOwner: "Evaluations team",
    status: "New",
    raisedBy: "Lisa M. (TAM)",
    aiHypothesis: {
      confidence: 74,
      description:
        "Evaluation results cache is being invalidated prematurely by a race condition in the refresh job. Dashboard shows empty until the next scheduled rebuild.",
      evidence: ["AWS support case", "evaluation-cache-miss logs"],
    },
    suggestedFix:
      "Add a lock to the cache refresh job to prevent concurrent invalidation. Implement a stale-while-revalidate pattern for the dashboard query.",
  },
  {
    id: "i3",
    severity: "P2",
    title: 'AutoSummary marks correct summaries as "Ignored"',
    productArea: "AutoSummary",
    mergedSources: null,
    age: "1d",
    customer: "Northwind Telecom",
    tenantId: "NWT-2093",
    source: "Teams",
    suggestedOwner: "Integrations team",
    status: "Triaged",
    raisedBy: "Mark D. (Support)",
    aiHypothesis: {
      confidence: 68,
      description:
        'A recent model update changed the confidence threshold, causing valid summaries below 0.85 to be classified as "Ignored" rather than "Accepted".',
      evidence: ["Teams channel report", "model version diff"],
    },
    suggestedFix:
      "Revert the confidence threshold to 0.72 or retrain the classifier with the updated model outputs.",
  },
  {
    id: "i4",
    severity: "P2",
    title: "Observability export: Agent Name column is blank",
    productArea: "Observability Dashboard",
    mergedSources: null,
    age: "1d",
    customer: "Vertex Health",
    tenantId: "VTX-8812",
    source: "Email",
    suggestedOwner: "Integrations team",
    status: "New",
    raisedBy: "Sarah K. (CSM)",
    aiHypothesis: {
      confidence: 79,
      description:
        "The export query joins on agent_id but the new agent table uses agent_uuid. Column returns NULL for all rows.",
      evidence: ["email thread", "export SQL query log"],
    },
    suggestedFix:
      "Update the export query to join on agent_uuid instead of agent_id. Add a regression test for export column completeness.",
  },
  {
    id: "i5",
    severity: "P2",
    title: "Rules engine not triggering on configured keyword",
    productArea: "Rules Engine",
    mergedSources: null,
    age: "2d",
    customer: "Sunrise Insurance",
    tenantId: "SUN-3391",
    source: "Salesforce",
    suggestedOwner: "Integrations team",
    status: "Triaged",
    raisedBy: "Tom R. (Support)",
    aiHypothesis: {
      confidence: 71,
      description:
        "Keyword matching switched to case-sensitive after the i18n update. Customer's keywords are lowercase but incoming text is mixed-case.",
      evidence: ["Salesforce case", "rules-engine changelog"],
    },
    suggestedFix:
      "Restore case-insensitive matching as the default. Add a toggle for case-sensitive mode in the rules config UI.",
  },
  {
    id: "i6",
    severity: "P3",
    title: "ROI numbers don't match between Home and Actions pages",
    productArea: "Agentic Analytics",
    mergedSources: null,
    age: "2d",
    customer: "Metro Logistics",
    tenantId: "MTL-1177",
    source: "Slack",
    suggestedOwner: "New Analytics team",
    status: "New",
    raisedBy: "Amy L. (CSM)",
    aiHypothesis: {
      confidence: 65,
      description:
        "Home page uses a 30-day rolling window while Actions page uses calendar month. The two queries diverge mid-month.",
      evidence: ["Slack thread", "analytics query definitions"],
    },
    suggestedFix:
      "Align both pages to use the same date window (recommend calendar month). Surface the date range in the UI header.",
  },
  {
    id: "i7",
    severity: "P3",
    title: "Knowledge answers cite an outdated article",
    productArea: "Knowledge",
    mergedSources: null,
    age: "3d",
    customer: "Pioneer Retail",
    tenantId: "PIO-6642",
    source: "Teams",
    suggestedOwner: "Knowledge team",
    status: "New",
    raisedBy: "Dan W. (Support)",
    aiHypothesis: {
      confidence: 60,
      description:
        "The knowledge index was last rebuilt before the article was updated. Stale embeddings still point to the old version.",
      evidence: ["Teams message", "knowledge index rebuild log"],
    },
    suggestedFix:
      "Trigger an incremental re-index for the affected article. Set up a webhook to auto-reindex on article publish.",
  },
];

const simulatedIssues = [
  {
    severity: "P1",
    title: "Voice bot dropping calls after 30 seconds",
    productArea: "Voice Bot",
    customer: "Apex Financial",
    tenantId: "APEX-9921",
    source: "Salesforce",
    suggestedOwner: "Voice team",
    raisedBy: "Karen P. (TAM)",
    aiHypothesis: {
      confidence: 88,
      description: "WebSocket keepalive interval was doubled in the latest deploy, causing the voice gateway to close idle connections after 30s instead of 60s.",
      evidence: ["Salesforce escalation", "gateway timeout logs"],
    },
    suggestedFix: "Revert the keepalive interval to 15s. Add a client-side reconnection handler for graceful recovery.",
  },
  {
    severity: "P1",
    title: "Chat routing sends all tickets to default queue",
    productArea: "Chat Routing",
    customer: "Delta Healthcare",
    tenantId: "DLTA-3304",
    source: "Email",
    suggestedOwner: "Routing team",
    raisedBy: "Mike J. (CSM)",
    aiHypothesis: {
      confidence: 76,
      description: "Skill-based routing config was reset during the tenant migration. All routing rules point to the default skill group.",
      evidence: ["email from customer", "routing config snapshot"],
    },
    suggestedFix: "Restore the routing rules from the pre-migration backup. Add a config validation step to the migration pipeline.",
  },
  {
    severity: "P2",
    title: "Dashboard latency spike during peak hours",
    productArea: "Analytics Dashboard",
    customer: "GlobalTech Solutions",
    tenantId: "GLBT-7712",
    source: "Teams",
    suggestedOwner: "Platform team",
    raisedBy: "Nina S. (Support)",
    aiHypothesis: {
      confidence: 72,
      description: "Aggregation queries are not using the partitioned index. Full table scans during peak traffic cause 10x latency.",
      evidence: ["Teams report", "slow query log"],
    },
    suggestedFix: "Add partition pruning hints to the aggregation queries. Consider pre-computing peak-hour rollups.",
  },
];

// Global mutable state for the serverless function (persists within a single instance)
let issueStore = [...issuesData];
let simulationIndex = 0;

module.exports = (req, res) => {
  // Enable CORS
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PATCH, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  const { method, url } = req;
  const path = url.replace(/^\/api\/issues\/?/, "").split("?")[0];
  const query = Object.fromEntries(new URL(url, "http://localhost").searchParams);

  // POST /api/issues/simulate
  if (method === "POST" && path === "simulate") {
    const template = simulatedIssues[simulationIndex % simulatedIssues.length];
    simulationIndex++;
    const newIssue = {
      ...template,
      id: uuidv4(),
      mergedSources: null,
      age: "just now",
      status: "New",
    };
    issueStore.unshift(newIssue);
    return res.status(201).json(newIssue);
  }

  // GET /api/issues/stats
  if (method === "GET" && path === "stats") {
    const openIssues = issueStore.length;
    const redAccounts = issueStore.filter((i) => i.severity === "P1").length;
    const newUntriaged = issueStore.filter((i) => i.status === "New").length;
    const sources = [...new Set(issueStore.map((i) => i.source))];
    return res.json({
      openIssues,
      redAccounts,
      newUntriaged,
      sourcesSynced: `${sources.length} / 5`,
      avgTimeToAlert: "8s",
    });
  }

  // PATCH /api/issues/:id
  if (method === "PATCH" && path) {
    const issue = issueStore.find((i) => i.id === path);
    if (!issue) return res.status(404).json({ error: "Issue not found" });
    const body = req.body || {};
    if (body.status) issue.status = body.status;
    if (body.suggestedOwner) issue.suggestedOwner = body.suggestedOwner;
    return res.json(issue);
  }

  // DELETE /api/issues/:id
  if (method === "DELETE" && path) {
    const index = issueStore.findIndex((i) => i.id === path);
    if (index === -1) return res.status(404).json({ error: "Issue not found" });
    issueStore.splice(index, 1);
    return res.status(204).end();
  }

  // GET /api/issues/:id
  if (method === "GET" && path && path !== "") {
    const issue = issueStore.find((i) => i.id === path);
    if (!issue) return res.status(404).json({ error: "Issue not found" });
    return res.json(issue);
  }

  // GET /api/issues (list with filters)
  if (method === "GET") {
    let result = [...issueStore];
    if (query.severity) {
      const sevList = query.severity.split(",");
      result = result.filter((i) => sevList.includes(i.severity));
    }
    if (query.source) {
      const srcList = query.source.split(",");
      result = result.filter((i) => srcList.includes(i.source));
    }
    if (query.status) {
      const stList = query.status.split(",");
      result = result.filter((i) => stList.includes(i.status));
    }
    if (query.search) {
      const q = query.search.toLowerCase();
      result = result.filter(
        (i) =>
          i.title.toLowerCase().includes(q) ||
          i.customer.toLowerCase().includes(q) ||
          i.tenantId.toLowerCase().includes(q)
      );
    }
    return res.json(result);
  }

  res.status(405).json({ error: "Method not allowed" });
};
