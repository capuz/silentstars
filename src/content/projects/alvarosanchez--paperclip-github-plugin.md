---
repo: "alvarosanchez/paperclip-github-plugin"
name: "paperclip-github-plugin"
description: "Paperclip plugin that syncs GitHub issues into Paperclip projects."
readmeQualityOk: true
url: "https://github.com/alvarosanchez/paperclip-github-plugin"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
topics: ["github", "github-issues", "integration", "issue-sync", "paperclip", "paperclip-plugin", "project-management"]
stars: 18
forks: 13
openIssues: 7
closedIssues: 10
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-03-30T10:07:56Z"
lastCommitAt: "2026-12-14T09:53:39Z"
lastReleaseAt: "2026-04-18T09:39:59Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 89
undervaluedScore: 57
maintainers: ["alvarosanchez", "github-actions[bot]", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/0bbe9fe2694c8bee7e77b4c654ece1c9d114c56a9766e22ef32e6dc5986f06c4/alvarosanchez/paperclip-github-plugin"
---

# paperclip-github-plugin

A Paperclip plugin that lets agents work from GitHub, with GitHub as the system of record:

- **One GitHub identity per company.** Agents act as a GitHub App's bot account (or as the owner of a personal token), and the credential never reaches the agent.
- **Webhook wakes.** The App's signed webhooks wake the agent an event route names, with a short prompt about the event. Each wake runs as a hidden Paperclip operation issue, so wakes for different pull requests run in parallel and a lost run is retried. GitHub issues and pull requests are not synced into Paperclip.
- **GitHub tools.** Agents read and write issues, pull requests, reviews, check runs, labels and review threads through 26 plugin tools.
- **Shared memory.** Short notes every agent in a company can save and recall, keyed by repository and topic.
