---
repo: "amberframework/asset_pipeline"
name: "asset_pipeline"
description: "Crystal shard for web assets, a design system and native UI: materials, AppKit and UIKit renderers, import maps and hashed static assets."
readmeQualityOk: true
url: "https://github.com/amberframework/asset_pipeline"
homepage: "https://amberframework.org"
language: "HTML"
languages: ["HTML", "Crystal"]
languagePcts: [51, 31]
topics: ["amber", "asset-pipeline", "crystal", "crystal-lang", "design-system", "import-maps", "ios", "liquid-glass", "macos", "native-ui"]
stars: 5
forks: 0
openIssues: 6
closedIssues: 15
watchers: 4
contributors: 5
recentReleases: 6
createdAt: "2023-04-25T17:55:41Z"
lastCommitAt: "2026-12-17T22:54:27Z"
lastReleaseAt: "2026-11-29T18:10:43Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 94
undervaluedScore: 82
maintainers: ["crimson-knight"]
openGraphImageUrl: "https://opengraph.githubassets.com/7e50c15eaa3538fcd71f8dd862d4906a6692e4f044463fc14ffdfa90afd3b63d/amberframework/asset_pipeline"
---

Asset Pipeline is a Crystal shard for the whole front of an app: a web asset compiler, a token-driven design system, and a native UI layer that draws one view tree with AppKit and UIKit. It is the asset layer of [Amber V2](https://github.com/amberframework/amber).

## Install

Add the shard to your `shard.yml`:

```yaml
dependencies:
  asset_pipeline:
    github: amberframework/asset_pipeline
    version: 0.44.1
```

Install with [Minecart](https://github.com/crimson-knight/shards) and commit the resulting `shard.lock` with its checksums.

```bash
minecart install
```

The version is typed once, as `version:` in `shard.yml`. At a release, change it
there and run `ruby scripts/version_references.rb write`, which updates
`AssetPipeline::VERSION`, the snippet above, `.amber-lsp/api/asset_pipeline.yml`
(`applies_to`), and `fixtures/api_card_eval/shard.lock`. CI runs
`ruby scripts/version_references.rb check` on every pull request and fails when
any of them differs from `shard.yml`.
