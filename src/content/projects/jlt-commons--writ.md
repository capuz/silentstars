---
repo: "jlt-commons/writ"
name: "writ"
description: "a DSL that blocks AI mistakes via proof"
readmeQualityOk: true
url: "https://github.com/jlt-commons/writ"
language: "Clojure"
languages: ["Clojure"]
languagePcts: [100]
topics: ["chez-scheme", "clojure", "jolt", "llm", "property-based-testing", "specification", "verification"]
stars: 21
forks: 1
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-09-21T15:50:27Z"
lastCommitAt: "2026-12-10T18:45:41Z"
lastReleaseAt: "2026-10-03T03:04:27Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 46
maintainers: ["yogthos"]
openGraphImageUrl: "https://opengraph.githubassets.com/660fe2b9fc34d20cdba1a29749028ad86515499f47b43a345c425db0f300192f/jlt-commons/writ"
---

# writ

writ checks plain Clojure against a spec of what the code is for. The spec
is the problem statement written so a machine can check it: signatures for
the public functions, and laws that say what their results mean. It lives
in its own namespace, and the code never mentions writ.

It is built for code an LLM writes. The spec is the intent: the problem's
states, the steps between them, and what each step means. An agent, or a
person, writes it first; then the implementation. writ is the gate
between them. Its report says what to fix: the rule that was broken, or
the law that failed, the smallest input that fails it, and the value each
side produced.

A spec is not a test suite. Tests pin down examples: this input gives that
output. A spec states what must hold for every input: the output is
ordered, and it has the same elements as the input. That is the meaning of
a sort, not a sample of it. writ also checks the spec itself. It rejects a
law that any implementation would satisfy, and it reports a function the
laws don't pin down, naming a trivial stand-in that would pass.
