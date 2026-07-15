const express = require("express");
const { v4: uuidv4 } = require("uuid");
const { issues, simulatedIssues } = require("../data/issues");

const router = express.Router();

// In-memory store
let issueStore = [...issues];
let simulationIndex = 0;

// GET /api/issues — list all issues with optional filters
router.get("/", (req, res) => {
  let result = [...issueStore];
  const { severity, source, status, search } = req.query;

  if (severity) {
    const sevList = severity.split(",");
    result = result.filter((i) => sevList.includes(i.severity));
  }
  if (source) {
    const srcList = source.split(",");
    result = result.filter((i) => srcList.includes(i.source));
  }
  if (status) {
    const stList = status.split(",");
    result = result.filter((i) => stList.includes(i.status));
  }
  if (search) {
    const q = search.toLowerCase();
    result = result.filter(
      (i) =>
        i.title.toLowerCase().includes(q) ||
        i.customer.toLowerCase().includes(q) ||
        i.tenantId.toLowerCase().includes(q)
    );
  }

  res.json(result);
});

// GET /api/issues/stats — dashboard summary
router.get("/stats", (req, res) => {
  const openIssues = issueStore.length;
  const redAccounts = issueStore.filter((i) => i.severity === "P1").length;
  const newUntriaged = issueStore.filter((i) => i.status === "New").length;
  const sources = [...new Set(issueStore.map((i) => i.source))];

  res.json({
    openIssues,
    redAccounts,
    newUntriaged,
    sourcesSynced: `${sources.length} / 5`,
    avgTimeToAlert: "8s",
  });
});

// GET /api/issues/:id — single issue detail
router.get("/:id", (req, res) => {
  const issue = issueStore.find((i) => i.id === req.params.id);
  if (!issue) return res.status(404).json({ error: "Issue not found" });
  res.json(issue);
});

// POST /api/issues/simulate — create a simulated new issue
router.post("/simulate", (req, res) => {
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
  res.status(201).json(newIssue);
});

// PATCH /api/issues/:id — update issue status
router.patch("/:id", (req, res) => {
  const issue = issueStore.find((i) => i.id === req.params.id);
  if (!issue) return res.status(404).json({ error: "Issue not found" });

  const { status, suggestedOwner } = req.body;
  if (status) issue.status = status;
  if (suggestedOwner) issue.suggestedOwner = suggestedOwner;

  res.json(issue);
});

// DELETE /api/issues/:id — remove an issue
router.delete("/:id", (req, res) => {
  const index = issueStore.findIndex((i) => i.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: "Issue not found" });
  issueStore.splice(index, 1);
  res.status(204).send();
});

module.exports = router;
