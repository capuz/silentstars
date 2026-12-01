---
repo: "OrangeproAI/orangepro-mcp"
name: "orangepro-mcp"
description: "OrangePro local-first CLI + MCP server for behavior mapping, grounded test generation, and dynamic proof."
readmeQualityOk: true
url: "https://github.com/OrangeproAI/orangepro-mcp"
homepage: "https://orangepro.ai"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [93]
topics: ["ai-test-generator", "ai-testing", "behavioral-coverage", "claude-code", "code-coverage", "developer-experience", "developer-tool", "end-to-end-testing", "graph-based-testing", "integration-testing"]
stars: 20
forks: 3
openIssues: 5
closedIssues: 1
watchers: 1
contributors: 6
recentReleases: 0
createdAt: "2026-07-07T04:31:15Z"
lastCommitAt: "2026-12-01T09:07:20Z"
lastReleaseAt: "2026-08-26T07:56:03Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 80
undervaluedScore: 38
maintainers: ["mas213", "cursoragent", "orangepro-ai"]
openGraphImageUrl: "https://opengraph.githubassets.com/e2ba6ec0bce2dad6ba16af77c6c2d90ca43b2e52c25384238c2141a432bd196e/OrangeproAI/orangepro-mcp"
---

---

OrangePro maps every public function in your repository, links each one to the tests that actually call it, and ranks what's left by what it can break. For a test you care about, it breaks the function in an isolated copy and checks that the test fails. It runs on your machine, uses no AI model for scoring, and sends nothing to OrangePro. Mapping, gap ranking and proof work with no model key. Drafting a test with real assertions needs a model provider; with no key, `provider: deterministic` returns placeholders only (see Model setup under [Reference](#reference)).

```bash
npx -y @orangepro/mcp-server@latest start .
```

---
