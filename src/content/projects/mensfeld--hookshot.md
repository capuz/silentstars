---
repo: "mensfeld/hookshot"
name: "hookshot"
description: "A self-hosted webhook relay service built with Rails 8. Receives webhooks, filters them based on configurable rules, and dispatches to multiple target endpoints."
readmeQualityOk: true
url: "https://github.com/mensfeld/hookshot"
language: "Ruby"
languages: ["Ruby"]
languagePcts: [76]
topics: ["rails", "ruby", "webhook-receiver", "webhook-relay", "webhook-server", "webhooks", "webhooks-catcher"]
stars: 8
forks: 0
openIssues: 1
closedIssues: 4
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2025-12-22T08:10:28Z"
lastCommitAt: "2026-12-28T13:52:28Z"
status: "thriving"
tags: []
healthScore: 94
undervaluedScore: 70
maintainers: ["coipond-renovate[bot]", "mensfeld", "coipond-coder[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/7e35663adbc75a8aa7bfe832548ae25e379eeed8fa6501f42ebd1a976d8e228f/mensfeld/hookshot"
---

# Hookshot

A self-hosted webhook relay service built with Rails 8. Receives webhooks, filters them based on configurable rules, and dispatches to multiple target endpoints.

## Quick Start

```bash
# Clone and install
git clone https://github.com/mensfeld/hookshot.git
cd hookshot
bundle install
npm install

# Setup database and assets
rails db:create db:migrate
rails tailwindcss:build

# Start the web server (port 3000) and the Tailwind CSS watcher;
# enqueued jobs run inside the web server, recurring tasks do not (see Background Jobs)
./bin/dev
```

Then:
1. Visit `http://localhost:3000/admin/targets` (login: `admin` / `changeme`)
2. Create a target with your destination URL
3. Send webhooks to `http://localhost:3000/webhooks/receive`
