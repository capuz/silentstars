---
repo: "spree/spree-starter"
name: "spree-starter"
description: "@spree application starter template"
readmeQualityOk: true
url: "https://github.com/spree/spree-starter"
homepage: "https://spreecommerce.org"
language: "Ruby"
languages: ["Ruby"]
languagePcts: [98]
topics: ["spree", "commerce", "ecommerce"]
stars: 402
forks: 256
openIssues: 1
closedIssues: 95
watchers: 26
contributors: 30
recentReleases: 0
createdAt: "2015-11-01T19:47:09Z"
lastCommitAt: "2026-12-05T12:22:31Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "fork_magnet"]
healthScore: 98
undervaluedScore: 39
maintainers: ["damianlegawiec", "mad-eel"]
openGraphImageUrl: "https://opengraph.githubassets.com/0b19ad144b308bff90b665846da90b149cbb28506a80a53007360eb0cc464063/spree/spree-starter"
---

# Spree Starter

The Rails application behind every [Spree Commerce](https://spreecommerce.org) 6 project. It serves:

- the **Store API** for storefronts and mobile apps
- the **Admin API**
- the **Admin Dashboard**, at `/dashboard`
- **background jobs**, with their dashboard at `/jobs`
- **transactional emails**

Projects created with `create-spree-app` keep this application in their `server/` directory.

## Getting started

Create a new project with [`create-spree-app`](https://spreecommerce.org/docs/developer/create-spree-app/quickstart):

```bash
npx create-spree-app@latest my-store
```

It sets up this application together with:

- the Admin Dashboard and an optional Seller Panel for marketplaces, as apps you can customize
- an optional Next.js storefront
- the [Spree CLI](https://spreecommerce.org/docs/developer/cli/quickstart), which runs everything in Docker
- the Spree agent skills for AI coding agents

You only need Node.js and Docker.

Just evaluating Spree? Skip self-hosting and use a [hosted sandbox](https://spreecommerce.org).
