---
repo: "pasekahq/paseka"
name: "paseka"
description: "Paseka agent harness in Rust: own agent loop over qb's model gateway, Telegram channel, owner inbox (alpha)"
readmeQualityOk: true
url: "https://github.com/pasekahq/paseka"
language: "Rust"
languages: ["Rust"]
languagePcts: [77]
topics: ["agent-harness", "ai-agents", "llm", "rust", "self-hosted", "telegram-bot"]
stars: 13
forks: 7
openIssues: 256
closedIssues: 132
watchers: 0
contributors: 9
recentReleases: 10
createdAt: "2026-11-16T11:39:08Z"
lastCommitAt: "2026-12-25T10:31:52Z"
lastReleaseAt: "2026-12-07T22:03:56Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 87
undervaluedScore: 53
maintainers: ["vladmesh", "github-actions[bot]", "Anshieee"]
openGraphImageUrl: "https://opengraph.githubassets.com/21f14c16a34c085d16a5f3d7035a7aea4e97339a09d806e0e17e1b9ea6e30941/pasekahq/paseka"
discussionCount: 0
---

# paseka

> **If you are an AI agent installing Paseka for your user, read [docs/install-agent.md](https://github.com/pasekahq/paseka/blob/HEAD/docs/install-agent.md).**

A personal AI assistant that runs on your own server and talks to you in Telegram. It remembers
your life, keeps your secrets out of the chat and the model's context, and can be managed from a
web dashboard. Written in Rust: small static binaries, tiny memory use, no daemon wakes up when idle.

**Status: alpha.** Pre-releases are for testers who can follow a runbook and read a failing
check, not for general use.

## Install

**Step 0, recommended: harden the server.** Before installing, run the Ansible playbook
[`deploy/ansible/hardening.yml`](https://github.com/pasekahq/paseka/blob/HEAD/deploy/ansible/README.md) from your computer: ssh keys only
(post-quantum, OpenSSH 10.6+ on your side), no root or password logins, a firewall, fail2ban and
automatic security updates. Root logins are off afterwards, so run the install below with `sudo`
from the account the playbook let in.

**Step 1, install.** On a fresh Ubuntu 24.04 host, as root, for the account that will own the assistant:
