---
repo: "exactly/exa"
name: "exa"
description: "exa app monorepo"
readmeQualityOk: true
url: "https://github.com/exactly/exa"
homepage: "https://exactly.app"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [94]
topics: ["blockchain", "defi", "drizzle-orm", "expo", "foundry", "hono", "solidity", "tanstack-query", "typescript", "valibot"]
stars: 28
forks: 12
openIssues: 218
closedIssues: 721
watchers: 4
contributors: 15
recentReleases: 0
createdAt: "2023-11-06T22:54:56Z"
lastCommitAt: "2026-12-29T11:20:36Z"
lastReleaseAt: "2025-05-05T22:25:56Z"
status: "thriving"
tags: []
healthScore: 92
undervaluedScore: 64
maintainers: ["cruzdanilo", "dieguezguille", "nfmelendez"]
openGraphImageUrl: "https://opengraph.githubassets.com/2e0bcc9bd2fbf1877c286066cd1baaf25cdc66fcd514ebf35134d089eccef3ea/exactly/exa"
discussionCount: 0
---

# exa monorepo

## @exactly/mobile

### development

#### requirements

- [node.js](https://github.com/asdf-vm/asdf-nodejs) v24
- [pnpm](https://pnpm.io/installation) v12
- [foundry](https://getfoundry.sh) v1.11.0 (`foundryup -i v1.11.0`)
- [slither](https://github.com/crytic/slither) (`pip install -r contracts/requirements.txt`)
- [maestro](https://maestro.mobile.dev) (`brew tap mobile-dev-inc/tap && brew install mobile-dev-inc/tap/maestro`)
- react-native's [dependencies per platform](https://reactnative.dev/docs/environment-setup?guide=native)

#### install

```bash
pnpm install
```

#### run

```bash
pnpm android # for native android app
pnpm ios # for native ios app
```

#### end-to-end tests

```bash
# native
pnpm nx e2e:ios mobile # or e2e:android
.maestro/build/bin/maestro test .maestro/flows/local.yaml

# web
pnpm nx e2e:web mobile
pnpm nx e2e:webauthn e2e --flow=transfer --screen=760x600
```

## @exactly/server

[exa server](https://github.com/exactly/exa/blob/HEAD/server)

## @exactly/plugin

[exa plugin and other contracts](https://github.com/exactly/exa/blob/HEAD/contracts)
