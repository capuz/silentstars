---
repo: "xukp20/harness-mux"
name: "harness-mux"
description: "Symmetric local & multi-node agent collaboration bus (mail + inbox doorbells) and provider-isolated Codex task runtime across Codex, Claude Code, Gemini/AGY, DSH, and Pi."
readmeQualityOk: true
url: "https://github.com/xukp20/harness-mux"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 12
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 9
createdAt: "2026-11-07T04:34:52Z"
lastCommitAt: "2026-12-09T17:10:04Z"
lastReleaseAt: "2026-12-09T06:28:39Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 78
undervaluedScore: 41
maintainers: ["xukp20"]
openGraphImageUrl: "https://opengraph.githubassets.com/3138e8392a64fe51380fa63a2981c27eba946f1b76a2872f7812edfeaaaeb82a/xukp20/harness-mux"
---

# `harness-mux` (`hmux`)

**Unified multi-harness agent runtime (`codex`, `claude`, `pi`, `agy`, `dsh` + universal `acp`), zero-intrusion collaboration bus (`mail` + `inbox`), and on-demand SSH reverse tunnels across Linux, macOS, and Windows.**

---

## What It Does

`harness-mux` connects multiple AI coding agents on one machine or across Linux / macOS / Windows hosts — **without patching host agents or running any public relay daemon**:

1. **Equal Layer 1 Multi-Harness Drivers + Universal ACP (`--harness`)**: Drive 5 zero-adapter native harnesses (`codex`, `claude`, `pi`, `agy`, `dsh`) plus any [Agent Client Protocol (ACP)](https://agentclientprotocol.com) CLI (`--harness acp --agent <profile>`) locally or over SSH through one CLI (`create`, `send`, `list --harness all`, `read`, `status`, `watch`, `interrupt`, `fork`, `wait`). Non-Codex harnesses require **zero `codex` binary**; Codex keeps its native `app-server` SSOT and lets your official subscription Codex App coexist with isolated third-party provider servers.
2.
