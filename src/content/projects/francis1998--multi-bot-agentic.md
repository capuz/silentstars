---
repo: "Francis1998/multi-bot-agentic"
name: "multi-bot-agentic"
description: "Deterministic agent orchestration with SQLite checkpoints, resumable forks, human approvals and bounded subagents. Compare decision paths and audit tool calls without replaying them."
readmeQualityOk: true
url: "https://github.com/Francis1998/multi-bot-agentic"
homepage: "https://github.com/Francis1998/multi-bot-agentic#readme"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["multi-agent", "observe-decide-act", "ai-agents", "agent-orchestration", "event-sourcing", "human-in-the-loop", "mcp-client", "model-context-protocol", "checkpointing", "deterministic"]
stars: 11
forks: 0
openIssues: 8
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-06-21T05:39:31Z"
lastCommitAt: "2026-12-29T18:02:14Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 38
maintainers: ["Francis1998"]
openGraphImageUrl: "https://opengraph.githubassets.com/84db7605b0c0918c95aca617d268fd021ddffea3fa24d8f8613f4b0e7b4b0407/Francis1998/multi-bot-agentic"
---

# multi-bot-agentic

**Models propose; the runner decides.** A Python Observe → Decide → Act loop turns model text into
rule-checked actions and records the reasons in SQLite. You can inspect a decision, stop before a tool
runs, and continue in a different process without losing the evidence.

## 60-Second Quickstart

**Rehearse a billing portal rollback.** Keep the original launch run, fork it as a planner that
can only call `checklist`, and require sign-off. The demo plays the local reviewer: it edits the
checklist subject, approves the call, and resumes. The fake model's first final answer isn't JSON;
watch the real runner reject it and produce a schema-validated plan on the second attempt.

From the checkout, with Bash and Python 3.10+ on `PATH` (`python`). **No install, `.env`, API key,
MCP server, or network is needed.** Use a shell with default `MULTIBOT_*` safety settings.

```bash
bash scripts/run_demo.sh demo-output/release-review
PYTHONPATH=src python -m multi_bot_agentic.cli replay \
  --event-log demo-output/release-review/runs.sqlite --run-id rollback --event-type decision --format text
```

Three rows from that replay:
