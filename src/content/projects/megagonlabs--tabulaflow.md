---
repo: "megagonlabs/tabulaflow"
name: "tabulaflow"
description: "Open-source data agent and Python library for querying, transforming, and visualizing any kinds of data - databases, files, knowledge graphs, Hugging Face datasets, and the web."
readmeQualityOk: true
url: "https://github.com/megagonlabs/tabulaflow"
homepage: "https://megagonlabs.github.io/tabulaflow/"
language: "Python"
languages: ["Python"]
languagePcts: [94]
topics: ["ai-agent", "data-agent", "data-analysis", "data-visualization", "duckdb", "huggingface", "knowledge-graph", "llm", "neo4j", "python"]
stars: 11
forks: 0
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 4
recentReleases: 10
createdAt: "2026-09-24T07:17:45Z"
lastCommitAt: "2026-12-10T15:53:55Z"
lastReleaseAt: "2026-12-10T15:14:19Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 51
maintainers: ["yanlinf", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/f77f02752df480a7cbe4affb61791811e1e1606c6b93c229e3df7f1985242bfe/megagonlabs/tabulaflow"
---

TabulaFlow is an open-source data agent application, as well as a library for building data agents.
See the [documentation](https://megagonlabs.github.io/tabulaflow/).

Think of it as Claude Code for data: describe in natural language what you want
to analyze, visualize, or transform. It works with all kinds of data, including
SQL and graph databases, files, Hugging Face datasets, Wikidata, and web pages.
You can also browse data directly without an LLM or use it like a coding agent to write code
or handle everyday tasks.

Unlike existing coding-agent harnesses that are built around files and the
shell, TabulaFlow treats tables as first-class citizens, as its name suggests.
The agent writes only queries and visualization specifications, while TabulaFlow
handles data resolution, rendering, and provenance tracking. Its core harness is
**shell-independent**, making it particularly suitable for building data applications without requiring sandboxes.
[Compare token efficiency](https://megagonlabs.github.io/tabulaflow/#how-does-tabulaflow-work)
