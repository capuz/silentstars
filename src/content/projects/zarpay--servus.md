---
repo: "zarpay/servus"
name: "servus"
description: "A ruby gem for managing service objects."
readmeQualityOk: true
url: "https://github.com/zarpay/servus"
language: "Ruby"
languages: ["Ruby"]
languagePcts: [96]
stars: 44
forks: 8
openIssues: 4
closedIssues: 15
watchers: 0
contributors: 10
recentReleases: 1
createdAt: "2025-06-05T18:00:17Z"
lastCommitAt: "2026-12-12T18:49:37Z"
lastReleaseAt: "2026-10-22T13:58:04Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 93
undervaluedScore: 56
maintainers: ["claude", "sebscholl"]
openGraphImageUrl: "https://opengraph.githubassets.com/e3085600338e2fdee34a8584a23d367967f2c8fc7ab13bbbf684456f7e3b3c9a/zarpay/servus"
---

# Servus

A disciplined service-object pattern for Ruby and Rails.

Most mature Rails apps grow a `services/` directory. Servus gives each service the same shape — one entrypoint, one response object, and opt-in layers for validation, guards, events, and async.

## Documentation

Full documentation at **[zarpay.github.io/servus](https://zarpay.github.io/servus)**

Coming from 1.x? Read [Upgrading to 2.0](https://zarpay.github.io/servus/getting-started/upgrading).

## Quick Start

Add to your Gemfile:

```ruby
gem 'servus'
```

```bash
bundle install
```

Set it up — a starter [code catalog](https://zarpay.github.io/servus/features/code-catalog) and an initializer:

```bash
rails g servus:install
```

Generate a service:

```bash
rails g servus:service treasury/transfer_gold from_account to_account gold_dragons
```

Write the service:
