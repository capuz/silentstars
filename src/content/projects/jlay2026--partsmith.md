---
repo: "JLay2026/partsmith"
name: "partsmith"
description: "A parametric-CAD server for AI agents — author 3D-printable parts in build123d via REST + MCP, then render, cross-section, version, validate, and export STL/STEP/3MF."
readmeQualityOk: true
url: "https://github.com/JLay2026/partsmith"
language: "Python"
languages: ["Python"]
languagePcts: [98]
topics: ["build123d", "cad", "3d-printing", "mcp", "model-context-protocol", "parametric-cad", "ai-agents", "bambu-lab", "fastapi", "homelab"]
stars: 5
forks: 0
openIssues: 2
closedIssues: 13
watchers: 0
contributors: 4
recentReleases: 2
createdAt: "2026-06-08T23:45:30Z"
lastCommitAt: "2026-12-11T19:56:54Z"
lastReleaseAt: "2026-10-05T02:42:39Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 94
undervaluedScore: 59
maintainers: ["digispark-bot", "JLay2026", "denkhaus-werk"]
openGraphImageUrl: "https://opengraph.githubassets.com/341f53e598f033de211621ba53432d2e2b2d3157d1ae294a1793c864d6a8b8ee/JLay2026/partsmith"
---

# partsmith

**A parametric-CAD server built for AI agents.** partsmith wraps
[build123d](https://github.com/gumyr/build123d) (OpenCascade) behind a
small REST API **and** a Model Context Protocol (MCP) endpoint, so an
LLM client like Claude can design real, printable 3D parts by writing
build123d Python — then render, measure, validate, version, and export
them, all over a single HTTP surface.

It's headless, small, and designed to live on a Linux host behind an
authenticating reverse proxy. The container does no authentication
itself — the perimeter is the security boundary (see
[`SECURITY.md`](https://github.com/JLay2026/partsmith/blob/HEAD/SECURITY.md)).
