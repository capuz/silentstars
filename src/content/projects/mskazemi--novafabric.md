---
repo: "MSKazemi/novafabric"
name: "novafabric"
description: "Open-source replay and evidence infrastructure for AI agents. Capture runs as portable Run Capsules for replay, diff, lineage, provenance, and audit."
readmeQualityOk: true
url: "https://github.com/MSKazemi/novafabric"
homepage: "https://novafabric.ai"
language: "Python"
languages: ["Python"]
languagePcts: [86]
topics: ["ai-agents", "ai-governance", "auditability", "cli", "in-toto", "llm", "llmops", "mlops", "opentelemetry", "provenance"]
stars: 10
forks: 1
openIssues: 0
closedIssues: 118
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-06-25T10:09:57Z"
lastCommitAt: "2027-01-01T10:43:00Z"
lastReleaseAt: "2026-12-31T17:20:31Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 99
undervaluedScore: 64
maintainers: ["MSKazemi"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1280150726/cfd5bb3a-7d65-4dd8-ab04-b6f6aad90a7a"
fundingLinks: ["GITHUB:https://github.com/MSKazemi"]
discussionCount: 3
---

# NovaFabric

**Replayable, verifiable evidence for AI agent runs.**

[Website](https://novafabric.ai) · [Documentation](https://novafabric.ai/docs/) · [Quick start](#quick-start) · [Paper](https://arxiv.org/abs/2609.12582) · [Discussions](https://github.com/MSKazemi/novafabric/discussions)

---

**NovaFabric is open-source, self-hosted replay and evidence infrastructure for AI agents
and agentic systems.** It records each execution as a **Run Capsule**: a portable,
secret-scanned directory that you own. Capture needs no changes to your application
code. From a capsule you can **replay** the run, **diff** it against another run, trace
its **lineage**, and export a **signed Evidence Bundle** that an auditor can verify
without NovaFabric installed.

It runs on a laptop, and in Docker, on Kubernetes and on SLURM clusters through runners that
are experimental; online or air-gapped, with no accounts and no telemetry.

  ▶ <a href="https://youtu.be/uQatmJIJI68"><b>Watch the 7-minute demo</b></a>: capture, seal, verify, and two tamper attempts caught and named.
