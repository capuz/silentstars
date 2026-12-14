---
repo: "kawadeomkar/agent-warehouse"
name: "agent-warehouse"
description: "Ansible that turns VMs on your own hypervisor into signed-in coding-agent workstations: Proxmox VE and Claude Code today"
readmeQualityOk: true
url: "https://github.com/kawadeomkar/agent-warehouse"
homepage: "https://kawadeomkar.github.io/agent-warehouse/"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["ai-coding", "ansible", "ansible-playbook", "claude", "claude-code", "cloud-init", "development-environment", "homelab", "infrastructure-as-code", "proxmox"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-09-10T06:20:48Z"
lastCommitAt: "2026-12-14T09:53:59Z"
lastReleaseAt: "2026-11-12T11:14:20Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 60
maintainers: ["kawadeomkar", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/30ed66ac695055d21c04a241dafae3ba780dbfcb0120e611f5b41a2f87faadc1/kawadeomkar/agent-warehouse"
---

# agent-warehouse

One program, `aw`, that turns a Proxmox VE host into [Claude Code](https://code.claude.com/docs) development VMs.
One command, `aw deploy alpha`, where `alpha` is the name you give the VM - any name you like, as a host name would be:

1. **Provision** – builds the base template from Ubuntu's 24.04 cloud image where it is missing, then clones a VM
   named `alpha` from it into the fleet's own pool on the Proxmox host, with your SSH key; your DHCP server gives it
   an address, and the guest agent reports it back.
2. **Configure** – installs a baseline, developer tooling (Node.js, Docker, GitHub CLI, uv, and optionally Rust),
   Claude Code and, if you choose it, Tailscale, and clones every repository of your GitHub account (or the ones you
   list) into `~/projects`. Then it signs the VM in: to Claude, which starts Remote Control so the session is on your
   phone too; `gh` to GitHub, ready to push; and Tailscale, to reach the VM from anywhere. Each sign-in is a page in
   your browser.
3.
