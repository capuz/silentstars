---
repo: "helv-io/skgate"
name: "skgate"
description: "Self-hosted MCP gateway and LLM proxy. Serve any MCP server or REST API behind OAuth 2.1, run stdio/git MCP servers on demand, and proxy AI providers (OpenAI, Anthropic, Gemini, Grok, Ollama) through one OpenAI-compatible API with model aliases and virtual keys. Grok subscription works with no API key."
readmeQualityOk: true
url: "https://github.com/helv-io/skgate"
homepage: "https://youtu.be/57oxqkjzb4w"
language: "Go"
languages: ["Go"]
languagePcts: [87]
topics: ["docker", "grok", "homelab", "mcp", "mcp-gateway", "mcp-proxy", "mcp-server", "model-context-protocol", "oauth", "oidc"]
stars: 14
forks: 0
openIssues: 1
closedIssues: 4
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-10-02T20:08:06Z"
lastCommitAt: "2026-12-29T17:50:20Z"
lastReleaseAt: "2026-10-04T00:11:46Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 94
undervaluedScore: 55
maintainers: ["Helvio88", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1402305266/3a66a19b-450c-4e0a-a4c3-43af03bb7d22"
---

## Name Origin

**skgate** /ɛsˈkɑːɡeɪt/ (ess-KAH-gate)

"sk" is how a lot of SI API keys start, and "gate" is for gateway. Not a great name, but it's ours.

The plane in the logo is an inside joke. The public wouldn't understand it, and I'm not about to explain it. Sorry.

## Quality

Yes

## Quick start

You need an [OIDC provider](#oidc-setup) with a confidential client for skgate. Admin login is OIDC only. Trying it on one machine? [docs/quickstart.md](https://github.com/helv-io/skgate/blob/HEAD/docs/quickstart.md) runs skgate with a bundled provider and no accounts.

```yaml
# docker-compose.yml
services:
  skgate:
    container_name: skgate
    image: ghcr.io/helv-io/skgate:latest
    restart: always
    ports:
      - 8080:8080
    environment:
      - PUBLIC_URL=https://skgate.example.com
      - OIDC_ISSUER=https://auth.example.com
      - OIDC_CLIENT_ID=skgate
      - OIDC_CLIENT_SECRET=change-me
    volumes:
      - ./data:/data
    healthcheck:
      test: ["CMD", "/skgate", "healthcheck"]
      interval: 30s
      timeout: 5s
      retries: 3
```
