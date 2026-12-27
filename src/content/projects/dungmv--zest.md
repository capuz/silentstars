---
repo: "dungmv/zest"
name: "zest"
description: "Fast, lightweight, and Git-friendly desktop REST API client built with Rust and GPUI."
readmeQualityOk: true
url: "https://github.com/dungmv/zest"
homepage: "https://zest-desktop.vercel.app"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["postman", "rest", "rest-api", "rest-client"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-10-12T19:04:33Z"
lastCommitAt: "2026-12-27T18:26:28Z"
lastReleaseAt: "2026-10-27T08:02:56Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 60
maintainers: ["dungmv"]
openGraphImageUrl: "https://opengraph.githubassets.com/aea58753361ce53aa2a7d830a57f6ae767ed32b3a18c8f014880d9cef0680d43/dungmv/zest"
---

# Zest

Zest is a local-first desktop API client for Windows, macOS, and Linux. It supports HTTP, GraphQL, WebSocket, gRPC, and Server-Sent Events (SSE).

Built in Rust with GPUI and `gpui-kit`, Zest stores requests and environments as YAML files that you can review and share through Git.

---

## ✨ Key Features

- **Workspaces and Git** — Drop a folder onto Zest, choose **Open Recent**, or use **Open Workspace from Git** to clone a repository. Review diffs, stage files, commit, browse history, switch branches, and fetch, pull, or push from the Git panel.
- **Request organization** — Drag requests and folders to reorder or nest them. Pin frequently used requests and save response examples alongside their requests.
- **Authentication and variables** — Inherit headers and authentication from the workspace or a folder. Use Basic auth, bearer tokens, or API keys. Reference environment variables with `{{name}}` and mark sensitive variables as secret.
- **Import and export** — Import OpenAPI 3.0/3.1 (JSON or YAML) and Postman Collection v2.1 (JSON). Export a workspace or folder to OpenAPI 3.0 (JSON or YAML). Export skips WebSocket and gRPC requests.
