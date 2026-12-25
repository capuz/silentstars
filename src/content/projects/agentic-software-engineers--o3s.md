---
repo: "agentic-software-engineers/o3s"
name: "o3s"
description: "Run AI agents on all your projects in one locked-down dev container, hardened by Claude Mythos."
readmeQualityOk: true
url: "https://github.com/agentic-software-engineers/o3s"
homepage: "https://agentic-software-engineers.com"
language: "Go"
languages: ["Go"]
languagePcts: [98]
topics: ["agents", "sandbox", "security"]
stars: 40
forks: 6
openIssues: 88
closedIssues: 144
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2025-11-18T18:35:16Z"
lastCommitAt: "2026-12-25T09:48:53Z"
lastReleaseAt: "2026-11-19T00:55:19Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 92
undervaluedScore: 62
maintainers: ["hansehart", "ase-renovate[bot]", "ase-release[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1099234623/23f1812e-2bd3-4279-a2f9-1e4cf57690d4"
---

## Commands

Run `o3s` alone for a menu that leads through each of them.

**firewall**
```sh
# Allows the hosts the cage may reach, for good or for a set time
o3s firewall add github.com --port 22 --port 443 --for 1h
```

**secret**
```sh
# Lets the cage use a secret while its value stays on the host
echo "$EXAMPLE_TOKEN" | o3s secret add EXAMPLE_TOKEN
```

**feature store**
```sh
# Selects where the cage's tools come from, curated, reproducible and locked down
o3s feature store add ghcr.io/agentic-software-engineers/devcontainer-features
```

**feature**
```sh
# Installs a tool properly, pinned and wired to its hosts, env and config
o3s feature add ghcr.io/agentic-software-engineers/devcontainer-features/claude-code
```

**project**
```sh
# Clones a repository into ~/projects in the cage and adds it to the workspace
o3s project add torvalds/linux
```

**cage**
```sh
# Opens a shell in the home's cage
o3s cage shell

# Collects the home's logs and the engine's view of its cage into a folder, as they stand
o3s cage logs
```

**update**
```sh
# Brings the binary, its images, the stack and your features forward
o3s update
```
