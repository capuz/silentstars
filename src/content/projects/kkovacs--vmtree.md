---
repo: "kkovacs/vmtree"
name: "vmtree"
description: "🌳VMTREE is a fast and easy way to provision self-hosted ephemeral VMs."
readmeQualityOk: true
url: "https://github.com/kkovacs/vmtree"
homepage: "https://vmtree.net"
language: "Shell"
languages: ["Shell"]
languagePcts: [100]
topics: ["bash", "cloud-development-environment", "devops", "lxd", "self-hosted"]
stars: 53
forks: 3
openIssues: 0
closedIssues: 1
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2022-06-25T08:25:10Z"
lastCommitAt: "2026-12-15T09:54:03Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 83
undervaluedScore: 38
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/7924986e7254cbd23cca8811eed971898a304c39886f193ce8a2acb6c1496dd5/kkovacs/vmtree"
---

# 🌳VMTREE is easy ephemeral VMs on your own server.

**TL;DR:** A lightweight, self-hosted alternative to GitPod or GitHub Codespaces. Provision a fresh VM instantly just by SSH-ing into a new subdomain (e.g., `ssh demo-foo.example.com`).

- 🚀 **Instant Provisioning:** `ssh <name>.example.com` creates and connects you to a new VM.
- 🌐 **Automatic Networking:** Every VM gets a dedicated HTTPS subdomain via Caddy.
- 💾 **Smart Storage:** Shared `/persist/` directory for data that survives VM resets.
- 🧹 **Auto-Cleanup:** VMs are ephemeral and automatically destroyed nightly to save resources.
- 🛠️ **Pure Simplicity:** Written in Bash; uses LXD/Incus containers (high density) or QEMU VMs (full isolation).
- 🤖 **Not post-AI slop:** It's how our DevOps team survived COVID's years of WFH. 😷

# README.md

These scripts turn a server (or VM) into a bountiful 🌳 "VM tree", on which you can easily start up ephemeral VMs. Originally for our **self-hosted** cloud development environments, but usable in many ways: in a **CI/CD pipeline**, as **acceptance testing environments**, for **demoing purposes**, or really anything you can use an Ubuntu environment for.
