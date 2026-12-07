---
repo: "walnuthq/miden-playground"
name: "miden-playground"
description: "A web-based playground for Miden: create accounts, consume notes, and submit transactions."
readmeQualityOk: true
url: "https://github.com/walnuthq/miden-playground"
homepage: "https://playground.miden.xyz"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["miden", "rust"]
stars: 35
forks: 10
openIssues: 5
closedIssues: 431
watchers: 4
contributors: 6
recentReleases: 0
createdAt: "2024-12-02T15:48:59Z"
lastCommitAt: "2026-12-07T10:29:02Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 100
undervaluedScore: 62
maintainers: ["saimeunt"]
openGraphImageUrl: "https://opengraph.githubassets.com/bb6073bf72b0ba86cb1a075b3ca8c391fe5f8daf1a02f8c70370888cc9377259/walnuthq/miden-playground"
---

This is the source code that runs the [Miden Playground](https://playground.miden.xyz) web application. Below you will find the docs on how to contribute to the project and get it up and running locally for further development.

Miden Playground is brought to you by [Walnut](https://www.walnut.dev).

## ⚙️ Installation

The app requires the following dependencies:

- [NodeJS](https://nodejs.org/) >= 26
- [pnpm](https://pnpm.io/) >= 12

## 👩‍💻 Local Development

For contributing to the project, you can quickly get the application running by following these steps:

Clone this repository:

```sh
git clone https://github.com/walnuthq/miden-playground.git
```

Install dependencies:

```sh
pnpm install
```

Start up the app and see it running at http://localhost:3000

```sh
pnpm dev
```

### Environment variables

Every variable is optional locally: unset ones fall back to local defaults (localhost services, the docker-compose database), or disable the feature (Para, analytics). Each app documents its variables in a committed `.env.example`, to copy to `.env.local` for local overrides:
