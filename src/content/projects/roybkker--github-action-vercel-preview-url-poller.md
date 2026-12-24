---
repo: "RoyBkker/github-action-vercel-preview-url-poller"
name: "github-action-vercel-preview-url-poller"
description: "GitHub Action to retrieve Vercel preview deployment URLs and actively poll deployment status until ready. Perfect for CI/CD workflows that need to wait for Vercel deployments before running tests or other tasks."
readmeQualityOk: true
url: "https://github.com/RoyBkker/github-action-vercel-preview-url-poller"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
stars: 7
forks: 1
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 1
createdAt: "2025-03-24T11:49:44Z"
lastCommitAt: "2026-12-24T10:49:06Z"
lastReleaseAt: "2026-12-24T10:50:07Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 37
maintainers: ["RoyBkker"]
openGraphImageUrl: "https://opengraph.githubassets.com/80d32b4f78144f72d019a08e5cf519eb1dc31fb5d2dc6004aa355714bcd94039/RoyBkker/github-action-vercel-preview-url-poller"
---

# Wait for Vercel Preview Deployment

A GitHub Action that waits until Vercel has deployed the commit you are testing, then gives you its URL. Use it before Playwright, Cypress, Lighthouse or anything else that needs a live preview.

```yaml
name: E2E
on: pull_request

jobs:
  e2e:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
        with:
          # The commit Vercel builds. The default is a merge with the base branch.
          ref: ${{ github.event.pull_request.head.sha }}
      - uses: actions/setup-node@v7
        with:
          node-version: lts/*
      - run: npm ci
      - run: npx playwright install --with-deps chromium

      - uses: RoyBkker/github-action-vercel-preview-url-poller@v2
        id: vercel
        with:
          vercel_token: ${{ secrets.VERCEL_TOKEN }}
          vercel_project_id: prj_your_project_id
          vercel_team_id: team_your_team_id # only for team projects

      - run: npx playwright test
        env:
          BASE_URL: ${{ steps.vercel.outputs.url }}
          VERCEL_AUTOMATION_BYPASS_SECRET: ${{ secrets.VERCEL_AUTOMATION_BYPASS_SECRET }}
```
