---
repo: "mst-mkt/mixi2-application-sdk-ts"
name: "mixi2-application-sdk-ts"
description: "mixi2 Application SDK for TypeScript (Unofficial)"
readmeQualityOk: true
url: "https://github.com/mst-mkt/mixi2-application-sdk-ts"
homepage: "https://npmx.dev/package/@mst-mkt/mixi2-application-sdk-ts"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["mixi2"]
stars: 10
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-03-06T13:24:59Z"
lastCommitAt: "2026-12-19T09:32:32Z"
lastReleaseAt: "2026-05-11T16:05:17Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 93
undervaluedScore: 62
maintainers: ["mst-mkt", "renovate[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1174464303/bb4f9e91-e2f1-47a7-8063-a392d81d871e"
fundingLinks: ["GITHUB:https://github.com/mst-mkt"]
---

# mixi2 Application SDK for TypeScript

mixi2 の Application API を利用するための TypeScript SDK

> **Note**
>
> この SDK は mixi 公式ではありません。
> 以下の公式リソースをもとに開発しています。
>
> - [mixi2 Developer Platform 公式ドキュメント](https://developer.mixi.social/docs)
> - [mixigroup/mixi2-api](https://github.com/mixigroup/mixi2-api)
> - [mixigroup/mixi2-application-sdk-go](https://github.com/mixigroup/mixi2-application-sdk-go)

## インストール

### npm

```bash
pnpm add @mst-mkt/mixi2-application-sdk-ts
```

### JSR

```bash
deno add jsr:@mst-mkt/mixi2-application-sdk-ts
```

### Skills

このライブラリを使用するための Skill を公開しています。以下のような方法でインストールできます。

#### GitHub CLI (`gh skill`)

```bash
gh skill install  mst-mkt/mixi2-application-sdk-ts
```

#### `vercel-labs/skills` (`npx skills`)

```bash
npx skills add mst-mkt/mixi2-application-sdk-ts
```

## 環境サポート

このライブラリは以下のランタイム API に依存しており、環境によって利用できる機能が異なります。

- [`node:http2`](https://nodejs.org/api/http2.html): gRPC ストリーミングに使用
- [`crypto.subtle`](https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto): Webhook の署名検証に使用
