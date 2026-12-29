---
repo: "devsy-org/devsy"
name: "devsy"
description: "Deploy secure local and cloud environments for developers and agents"
readmeQualityOk: true
url: "https://github.com/devsy-org/devsy"
homepage: "https://devsy.sh"
language: "Go"
languages: ["Go"]
languagePcts: [84]
topics: ["ai", "containers", "cursor", "devcontainers", "docker", "docker-compose", "kubernetes", "linux", "podman", "vscode"]
stars: 161
forks: 19
openIssues: 2
closedIssues: 143
watchers: 2
contributors: 105
recentReleases: 0
createdAt: "2026-04-18T04:29:28Z"
lastCommitAt: "2026-12-29T22:51:52Z"
lastReleaseAt: "2026-05-18T16:45:54Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 100
undervaluedScore: 37
maintainers: ["skevetter", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/2f94d2b1c6c59117fa1970e17c025a0817645e3b078fb33a415647f2c33c7441/devsy-org/devsy"
fundingLinks: ["GITHUB:https://github.com/skevetter"]
discussionCount: 7
---

Devsy gives teams and their AI coding agents separate workspaces built from one standard definition. Workspaces run on Docker, Kubernetes, cloud providers, and SSH remote hosts.

Local external providers keep their configured runtime options when you use `devsy workspace up --disable-daemon`, including when a host secret has the same environment name. Provider options stay out of the workspace agent payload in this mode. Workspace logs use the configured runtime options as well.

Devsy has a desktop app and a command-line tool.
See the <a href="https://devsy.sh/docs/getting-started/install">Devsy Docs</a> for install steps.

Devsy uses the open <a href="https://containers.dev/">DevContainer standard</a>. Workspaces are portable across provider backends.

Run workspaces locally or remotely. Auto-shutdown stops idle ones.
Use cloud providers or self-managed platforms.
Run the same environment locally and remotely.
Works with VS Code and JetBrains.
Prebuilds, inactivity shutdown, and Git and Docker credential sync.
The desktop app manages workspaces. The CLI runs automation and platform integration.
