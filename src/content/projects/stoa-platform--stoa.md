---
repo: "stoa-platform/stoa"
name: "stoa"
description: "Open-source API and Model Context Protocol (MCP) gateway for AI agents, with access control, credential brokering, and audit logging."
readmeQualityOk: true
url: "https://github.com/stoa-platform/stoa"
homepage: "https://gostoa.dev"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [43, 26]
topics: ["api-management", "mcp", "multi-tenant", "observability", "agent-security", "ai-agents", "api-gateway", "go", "kubernetes", "model-context-protocol"]
stars: 12
forks: 7
openIssues: 13
closedIssues: 85
watchers: 1
contributors: 6
recentReleases: 0
createdAt: "2026-01-08T17:49:53Z"
lastCommitAt: "2026-12-29T13:19:40Z"
lastReleaseAt: "2026-03-25T11:22:58Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 97
undervaluedScore: 76
maintainers: ["caboulicam", "dependabot[bot]", "techkayacodes"]
openGraphImageUrl: "https://opengraph.githubassets.com/b8b74931d352c88688ae008b64d9aedfadc9d8cbc22de0ba69dd939cf66e3c1d/stoa-platform/stoa"
discussionCount: 3
---

You choose which tools each agent can call. STOA adds your API key only to
approved requests, keeping it out of the agent's configuration. The audit log
shows why STOA allowed or denied each call.

Signed roles and credential brokering for agent tools are in `preview`.

## Quick Start

Run the gateway, the control plane and an identity provider locally, then check
that a call without a valid token is refused. You need Bash, curl, openssl and
Docker Compose 2.1.1 or newer, with ports 8000, 8080 and 8081 free.

```bash
git clone https://github.com/stoa-platform/stoa.git
cd stoa/quickstart

# Random local credentials, in a file ignored by Git
umask 077
{
  for name in POSTGRES_PASSWORD KC_BOOTSTRAP_ADMIN_PASSWORD KEYCLOAK_CLIENT_SECRET \
              KEYCLOAK_ADMIN_CLIENT_SECRET STOA_ADMIN_API_TOKEN; do
    printf '%s=%s\n' "$name" "$(openssl rand -hex 24)"
  done
} > .env

docker compose up --wait   # the first run compiles the gateway: allow about 10 minutes
./verify.sh
```

The last lines show the result of each call:

```text
GET without token 401
GET with invalid token 401
GET with token 200
VERIFY_OK
```
