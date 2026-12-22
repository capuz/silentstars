---
repo: "RichGod93/bffgen"
name: "bffgen"
description: "CLI tool for generating secure Backend-for-Frontend (BFF) services with Go, Nodejs, and Python"
readmeQualityOk: true
url: "https://github.com/RichGod93/bffgen"
homepage: "https://www.npmjs.com/package/bffgen"
language: "Go"
languages: ["Go", "Go Template"]
languagePcts: [71, 24]
topics: ["cli", "developer-experience", "golang", "backend-for-frontend", "cli-tool", "code-generator", "developer-productivity", "nodejs", "fastapi", "python"]
stars: 14
forks: 0
openIssues: 0
closedIssues: 5
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2025-09-17T19:50:10Z"
lastCommitAt: "2026-12-22T12:45:25Z"
lastReleaseAt: "2025-10-09T23:23:06Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 93
undervaluedScore: 65
maintainers: ["RichGod93"]
openGraphImageUrl: "https://opengraph.githubassets.com/9c80d9ddfa16ef75bc0794a683928f2151e2d7e02c172cf4b5e75e8a927f3204/RichGod93/bffgen"
fundingLinks: ["GITHUB:https://github.com/RichGod93"]
discussionCount: 0
---

# bffgen

**Backend-for-Frontend (BFF) generator** - Scaffold secure, production-ready BFF services in **Go**, **Node.js (Express/Fastify)**, or **Python (FastAPI)** with JWT auth, rate limiting, CORS, and comprehensive logging.

---

## ⚡ Quick Start

### Go BFF

```bash
# Install
npm install -g bffgen

# Create Go BFF (Chi, Echo, or Fiber)
bffgen init my-go-bff --lang go --framework chi
cd my-go-bff && go run main.go
```

### Node.js BFF (Express)

```bash
# Create Express BFF (installs its dependencies; --skip-install to skip)
bffgen init my-express-bff --lang nodejs-express
cd my-express-bff
npm run dev
```

With pnpm or Yarn: `pnpm dlx bffgen init …` / `yarn dlx bffgen init …`, or
`--pkg-manager pnpm|yarn` (see [Package managers](#package-managers)).

### Node.js BFF (Fastify)

```bash
# Create Fastify BFF
bffgen init my-fastify-bff --lang nodejs-fastify --pkg-manager pnpm
cd my-fastify-bff
pnpm dev
```

### Python BFF (FastAPI)

```bash
# Create FastAPI BFF
bffgen init my-python-bff --lang python-fastapi
cd my-python-bff
./setup.sh && source venv/bin/activate
uvicorn main:app --reload
```

**Example Output:**
