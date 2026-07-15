# SwarmRadar

**One command center for every customer issue — see it, understand it, route it, the moment it happens.**

> Built for NICE CoDay / Sparkathon

## What It Does

SwarmRadar aggregates customer issues from multiple sources (Salesforce, AWS, Teams, Email, Slack) into a single command center. It uses AI to analyze root causes, suggest owners, and recommend fixes — replacing the manual "Red and Yellow accounts" weekly snapshot with a real-time, always-on dashboard.

### Key Features

- **Unified Issue Dashboard** — All customer issues from all sources in one table with severity, status, and suggested owner
- **AI Root-Cause Hypothesis** — Each issue gets an AI-generated root cause with confidence score, evidence links, and a suggested fix
- **Smart Routing** — Issues are automatically matched to the right team based on product area and historical patterns
- **De-duplication** — Issues reported through multiple channels are merged into a single record
- **Accounts View** — Customer health at a glance (Red / Yellow / Green) based on open issue severity
- **Sources View** — Monitor connected data sources and their sync status
- **Instant Alerts** — Webhook-based notifications to Teams or email when P1 issues land
- **Status Workflow** — New → Triaged → Assigned → Resolved, trackable at a glance

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, CSS (C26/CXone design system) |
| Backend | Node.js, Express |
| Serverless | Vercel Functions |
| Deployment | Vercel |

## Project Structure

```
SwarmRadar/
├── api/
│   └── issues.js          # Vercel serverless function (API)
├── client/
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── components/
│       │   ├── AccountsPage.js
│       │   ├── DetailPanel.js
│       │   ├── FiltersBar.js
│       │   ├── Header.js
│       │   ├── IssuesTable.js
│       │   ├── SettingsPage.js
│       │   ├── Sidebar.js
│       │   ├── SourcesPage.js
│       │   ├── StatsBar.js
│       │   └── Toast.js
│       ├── styles/
│       │   └── App.css
│       ├── App.js
│       └── index.js
├── server/
│   └── src/
│       ├── data/
│       │   └── issues.js   # Mock data
│       ├── routes/
│       │   └── issues.js   # Express routes
│       └── index.js        # Express server
├── vercel.json
└── package.json
```

## Getting Started

### Local Development

```bash
# Install dependencies
npm run install:all

# Run both server and client
npm run dev
```

Server runs on `http://localhost:3001`, client on `http://localhost:3000`.

### Deploy to Vercel

The project is configured for Vercel out of the box:

1. Push to GitHub
2. Import the repo in [Vercel](https://vercel.com)
3. Deploy — Vercel reads `vercel.json` automatically

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/issues` | List issues (supports `?severity=`, `?source=`, `?search=` filters) |
| GET | `/api/issues/stats` | Dashboard summary stats |
| GET | `/api/issues/:id` | Single issue detail |
| POST | `/api/issues/simulate` | Simulate a new incoming issue |
| PATCH | `/api/issues/:id` | Update issue status |
| DELETE | `/api/issues/:id` | Remove an issue |

## The Value

- **15 hrs/week** saved — senior time returned to real work
- **$47K–$70K/year** in reclaimed capacity
- **Catch red accounts early** — spot at-risk customers before they churn
- **True unification** — Salesforce, AWS, Teams, Email, Slack in one view

## Roadmap

- **Phase 1** — Ingest Teams, email, sample Salesforce and AWS
- **Phase 2** — De-duplicate records and AI-enrich issues
- **Phase 3** — Clean dashboard and working webhook alerts

## License

Internal — NICE CXone
