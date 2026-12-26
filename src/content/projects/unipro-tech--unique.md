---
repo: "UniPro-tech/UniQUE"
name: "UniQUE"
description: "The UniProject's OIDC IdP"
originalDescription: "The UniProject's OIDC IdP"
descriptionLang: "ja"
readmeQualityOk: true
url: "https://github.com/UniPro-tech/UniQUE"
language: "TypeScript"
languages: ["TypeScript", "Go"]
languagePcts: [50, 47]
stars: 8
forks: 1
openIssues: 19
closedIssues: 22
watchers: 2
contributors: 13
recentReleases: 0
createdAt: "2026-04-07T02:37:29Z"
lastCommitAt: "2026-12-26T11:03:08Z"
lastReleaseAt: "2026-05-03T12:20:33Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 89
undervaluedScore: 54
maintainers: ["uniproject-renovate[bot]", "yuito-it", "releaseactionbot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/62a793ba25ece32474c569dcd6b28eb06e7227ea93bdd25ef8177acec1af0958/UniPro-tech/UniQUE"
---

# UniQUE - Open ID Connect ID Provider

このプロジェクトは、[デジタル創作サークルUniProject](https://uniproject.jp)のためのOIDC認証基盤です。
Discord連携機能やアナウンス機能などを持ち合わせており、サークルの円滑な運営のために用いられています。

## Components

このプロジェクトはマイクロサービスアーキテクチャの思想を取り入れ、主に5つのコンポーネントに分離しています。

### Resource API Server

Goで作られたリソースAPIサーバーです。
ここで、UniQUEに保存されたすべてのデータを管理できます。

### Auth Server

認証・認可サーバーです。
ここでは、Open ID Connect 1.0 / OAuth 2.0に基づいた処理を行っています。
また、フロントエンドから受け取る認証リクエストを処理しています。

### Frontend

フロントエンドです。
ユーザーは基本的のこのコンポーネントを経由しWebUIを用いてアクセスします。
Next.jsで制作されており、このコンポーネントからデータベースへのアクセスは許可されていません。

### Mail Server

メールを送るためだけのシステムです。
ここであらゆる種類のメールのテンプレートと変換し、APIサーバー等から送信されたリクエストをもとにメールを配信します。

### UniQUE-DB

これは、マイグレーションファイルが含まれたデータベースマイグレーション用のコンポーネントです。
KubernetesのCronJobにより、1日1回、GitからCloneしたマイグレーションファイルをデータベースに反映します。

また、DBはMySQL互換です。

## デプロイ

Kubernetesへのデプロイには `deploy/helm/unique` のHelm Chartを使用します。
リリース版ChartはHarborの `oci://registry.uniproject.jp/infra/unique` に公開されます。
詳しい手順は[デプロイガイド](https://github.com/UniPro-tech/UniQUE/blob/HEAD/docs/kubernetes.md)を参照してください。

### Sealed Secretについて

暗号化のためには、下記条件を指定してください。

- mode - strict
- namespace - unique
- public key - `deploy/sealed-secrets/cert.pem`
