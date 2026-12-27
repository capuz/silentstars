---
repo: "Marwan-G/pavedline"
name: "pavedline"
description: "Build your SaaS from scratch to production, inside Claude Code: plan it, build it, run the full stack on your own computer, then send it to your cloud."
readmeQualityOk: true
url: "https://github.com/Marwan-G/pavedline"
language: "Python"
languages: ["Python"]
languagePcts: [81]
topics: ["ai-agents", "argocd", "claude-code", "fastapi", "gitops", "kubernetes", "multi-tenant", "nextjs", "saas"]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 3
contributors: 2
recentReleases: 2
createdAt: "2026-11-07T21:15:31Z"
lastCommitAt: "2026-12-27T16:42:16Z"
lastReleaseAt: "2026-12-26T22:01:27Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 43
maintainers: ["Marwan-G"]
openGraphImageUrl: "https://opengraph.githubassets.com/1dbf52ad98c5a81270c341ba848bd6aea11c5b45bea851180144d346e1c9573e/Marwan-G/pavedline"
---

# Pavedline

## Build your SaaS from scratch to production, inside Claude Code

Bring an idea. Get a website, a blog, a web app, an API and a mobile app, with a real Kubernetes stack running **on your
own laptop**. Then send the same setup to your cloud.

## Quick start

You need [Claude Code](https://code.claude.com/docs/en/setup) and a Mac or Linux computer with 16 GB of memory. If
other tools are missing, Pavedline offers to install them. Paste this in your terminal:

```bash
mkdir my-product && cd my-product

claude plugin marketplace add anthropics/claude-plugins-official
claude plugin marketplace add anthropics/knowledge-work-plugins
claude plugin marketplace add Marwan-G/pavedline
claude plugin install pavedline@pavedline

claude
```

Then type:

```
/pavedline:start
```

The page above opens on your computer. Select any block to see what it is and why it is there, keep or change the
choices, and approve. Until you do, nothing more is installed.

Already started with an older version? [Upgrade your project](https://github.com/Marwan-G/pavedline/blob/HEAD/docs/install.md#update-pavedline-and-a-project-you-already-started) and
go on where you stopped.
