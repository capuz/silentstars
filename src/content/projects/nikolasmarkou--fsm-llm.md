---
repo: "NikolasMarkou/fsm_llm"
name: "fsm_llm"
description: "A Finite State Machine hybrid with Large Language Models"
readmeQualityOk: true
url: "https://github.com/NikolasMarkou/fsm_llm"
language: "Python"
languages: ["Python"]
languagePcts: [96]
topics: ["finite-state-machine", "fsm", "large-language-models", "llms", "python", "state-machine", "agentic", "agentic-ai", "agentic-workflow", "agentic-workflows"]
stars: 18
forks: 1
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 3
recentReleases: 7
createdAt: "2025-05-08T18:14:35Z"
lastCommitAt: "2026-12-05T19:14:52Z"
lastReleaseAt: "2026-11-17T10:01:00Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 73
maintainers: ["NikolasMarkou"]
openGraphImageUrl: "https://opengraph.githubassets.com/f7cb1a5996c4e9025870a091ce0e53eaf40c99bb1942c8b9b19cce5ca03b6e15/NikolasMarkou/fsm_llm"
---

A language model call starts from nothing. A multi-turn conversation that must collect data, follow a set flow and decide the same way every time needs structure around the model. **FSM-LLM** is a Python framework for chatbots and agents that follow a fixed structure: you describe the conversation as a finite state machine in JSON, and the language model does the language work inside each state.

The split is simple. The **model** understands the user, pulls out facts and writes replies. The **state machine** decides where the conversation goes next, by rules evaluated in plain Python, so the same facts always lead to the same state. The **framework** keeps everything else: what was collected, the history, your hooks, sessions, budgets and an optional replayable log.

It is one package, `fsm_llm`, with a small core and subpackages on top: reasoning strategies, a workflow engine, agent patterns, a monitoring dashboard, an evaluation harness, runtime FSM synthesis and public test doubles. Every subpackage is built from the same parts as the core (stacked FSMs, message-free steps, one LLM layer), so there is one way to run a model, not one per subpackage.

---
