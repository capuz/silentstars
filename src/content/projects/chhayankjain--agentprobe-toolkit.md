---
repo: "chhayankjain/agentprobe-toolkit"
name: "agentprobe-toolkit"
description: "Test how your LLM agent handles tool failures. Wrap its tools, inject deterministic faults, and fail CI unless every fault actually fired. pytest-friendly, with OpenTelemetry traces. pip install agentprobe-toolkit"
readmeQualityOk: true
url: "https://github.com/chhayankjain/agentprobe-toolkit"
homepage: "https://agentprobe-toolkit.pages.dev/"
language: "Python"
languages: ["Python"]
languagePcts: [92]
topics: ["autogen", "chaos-engineering", "fault-injection", "langchain", "langgraph", "llm-agents", "observability", "opentelemetry", "reliability", "agent-testing"]
stars: 23
forks: 16
openIssues: 47
closedIssues: 42
watchers: 1
contributors: 11
recentReleases: 9
createdAt: "2026-05-20T11:56:47Z"
lastCommitAt: "2026-12-29T13:38:59Z"
lastReleaseAt: "2026-12-02T02:50:39Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 89
undervaluedScore: 58
maintainers: ["chhayankjain", "IzonIcy", "Boulea7"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1244579631/53b5e365-9ad9-466e-8e72-73902131bab4"
discussionCount: 1
---

---

**A tool raises an error. Does your agent recover, or does the request end?**

AgentProbe Toolkit runs your Python agent through tool failures, runaway loops and empty replies offline in pytest. No API keys or scenarios to write. [Try the support bot](https://agentprobe-toolkit.pages.dev/getting-started/#try-the-support-bot) · [Add to CI](https://agentprobe-toolkit.pages.dev/guides/adopt/#or-use-the-github-action)

```python
from agentprobe.sweep import sweep

from my_app import chat  # your entry point: chat(question) or chat(question, session_id)

def test_the_agent_survives_failures():
    sweep(chat, "Where is order 42?").assert_ok()
```

The LangGraph support bot in [`examples/sweep`](https://github.com/chhayankjain/agentprobe-toolkit/tree/main/examples/sweep) passes its own tests. On its original configuration (`build_chat(hardened=False)`), that one line finds 10 failing scenarios and 3 problems:
