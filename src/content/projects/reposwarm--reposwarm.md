---
repo: "reposwarm/reposwarm"
name: "reposwarm"
description: "Open-source multi-repo architecture discovery for AI coding agents. Analyze repositories, generate standardized .arch.md files, and keep them in a central results hub for agent context, onboarding and architecture reviews. GitHub, GitLab, CodeCommit, Azure DevOps and Bitbucket. Apache-2.0."
readmeQualityOk: true
url: "https://github.com/reposwarm/reposwarm"
language: "Python"
languages: ["Python"]
languagePcts: [95]
topics: ["ai", "architecture", "agent-context", "ai-agents", "architecture-documentation", "claude", "codebase-understanding", "developer-tools", "documentation", "multi-repo"]
stars: 325
forks: 71
openIssues: 4
closedIssues: 9
watchers: 7
contributors: 8
recentReleases: 0
createdAt: "2025-09-06T13:19:54Z"
lastCommitAt: "2026-12-16T01:05:18Z"
lastReleaseAt: "2026-03-06T01:52:06Z"
status: "thriving"
tags: []
healthScore: 77
undervaluedScore: 33
maintainers: ["royosherove", "dependabot[bot]", "SebConejo"]
openGraphImageUrl: "https://opengraph.githubassets.com/8df1643eb69131fdefb2cb18702b3ac4ab7c90d9b32f6df92c036ee780bb7b0f/reposwarm/reposwarm"
discussionCount: 5
---

# How do you give AI coding agents context across multiple repositories?

RepoSwarm analyzes repositories and generates standardized `.arch.md` architecture files.
It commits the results to a shared hub repository that coding agents can read as context.

Add that hub to your agent's workspace so it can consult architecture documentation across repositories.
Architects and developers can use the same output for onboarding and architecture reviews.
Generated findings need human review.

- **Git providers:** GitHub, GitLab, AWS CodeCommit, Azure DevOps and Bitbucket.
- **Model backends:** Anthropic API, Amazon Bedrock or a LiteLLM proxy.
- **Updates:** checks repository commits, branches and prompt versions to decide when to re-analyze.
- **Caching:** reuse prompt results stored in DynamoDB or local files; repository-level update checks use DynamoDB.
- **Runs with Temporal workflows.** Local setup requires running Docker, Docker Compose and Git.
- **License:** Apache-2.0.
