---
repo: "speedshop/agent-plane"
name: "agent-plane"
description: "A safe, secure, and scalable environment for an infinite number of AI agents. Any cloud, any client, any model."
readmeQualityOk: true
url: "https://github.com/speedshop/agent-plane"
language: "Ruby"
languages: ["Ruby", "Rust"]
languagePcts: [50, 29]
stars: 150
forks: 1
openIssues: 2
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-11-13T00:25:21Z"
lastCommitAt: "2026-12-15T23:35:04Z"
status: "newborn"
tags: ["solo_builder"]
healthScore: 86
undervaluedScore: 24
maintainers: ["nateberkopec"]
openGraphImageUrl: "https://opengraph.githubassets.com/49459ab6fb66daeb773b25e86be722468a321f9d7c0a6fd7fd46a3177f4f7e7e/speedshop/agent-plane"
---

# agent-plane

The infinitely scalable, secure and fast backend for AI agents.

Every agent running on `agent-plane` gets:

* **A secure sandbox**. `$ ap new claude` starts a new Claude Code session inside of two separate sandboxes: one for the harness, one for the agent's "hands" in the sandbox.
* **An infinitely scalable compute plane**. Dictate the size of the agent's initial sandbox (2vCPU, 4GB) but allow them to request up to an infinite amount of compute on any compute provider, like AWS, GCP, or more managed sandboxes like Modal and Daytona. Works on your own local machine or homelab too.
* **Access to your configured secrets and MCP servers**. Securely store and manage secrets (API keys, etc) and OAuth connections. Specify which agents can access which, and what tools or privileges they get. Mint short-lived access tokens by default.
* **No readable secrets, ever**. `agent-plane` uses a proxy so your agents _cannot access any secret value at any time_, including your inference keys.
* **Model access pathways**. Budgets, subscriptions, mapping to particular API keys for different agents.
* **Use any harness, or bring your own**.
