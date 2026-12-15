---
repo: "dburriss/haya-net"
name: "haya-net"
description: "Generate documentation and diagrams for .NET codebases"
readmeQualityOk: true
url: "https://github.com/dburriss/haya-net"
homepage: "https://devonburriss.me/haya-net/"
language: "F#"
languages: ["F#", "C#"]
languagePcts: [53, 29]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2024-09-14T08:22:35Z"
lastCommitAt: "2026-12-15T09:53:05Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 78
maintainers: ["dburriss"]
openGraphImageUrl: "https://opengraph.githubassets.com/9b991be634a41130e97c3ebf7f4ea98373ea292f8d2776eb1803c7d441f623de/dburriss/haya-net"
---

Haya reads small annotations you put next to your code (<code>Responsibility</code>, <code>Important</code>, <code>Collaborator</code>, <code>App</code>)
  and generates CRC documents, C4 diagrams, a Backstage catalog and Datadog Software Catalog entities, for <b>C#</b> and <b>TypeScript</b> codebases.

## Goals

Documentation goes stale in proportion to how far it sits from the code it describes. A code comment is easier to keep
current than a Markdown file in the repo, and that is easier than a page in an external wiki. Haya is built on that:
