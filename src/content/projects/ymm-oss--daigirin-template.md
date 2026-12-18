---
repo: "ymm-oss/daigirin-template"
name: "daigirin-template"
description: "A template repository to make yumemi-daigirin books"
readmeQualityOk: true
url: "https://github.com/ymm-oss/daigirin-template"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [91]
stars: 14
forks: 4
openIssues: 6
closedIssues: 57
watchers: 3
contributors: 13
recentReleases: 0
createdAt: "2023-07-27T12:55:50Z"
lastCommitAt: "2026-12-18T05:17:25Z"
lastReleaseAt: "2026-08-02T23:13:07Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem"]
healthScore: 93
undervaluedScore: 69
maintainers: ["mitsuharu", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/b6885bec8972a630e80e4b6f5baf698e3bd962c53af7e50ef9eca6b945d00486/ymm-oss/daigirin-template"
---

# daigirin-template

技術同人誌のテンプレートリポジトリです。新しい同人誌を作成するときは、このリポジトリを利用してください。

## 執筆エントリー

> **Note**
>
> この執筆エントリーは、ゆめみより執筆委員会が執筆者の参加や進捗管理で利用します

進捗管理のため、参加者は空コミットのドラフト PR で作成してください。ローカルに執筆環境を用意しなくても、次のいずれかの方法で参加表明 PR を作成できます。

- **GitHub Actions**: Actions タブの「Create Entry Pull-Request」ワークフローで「Run workflow」を実行します。表示名とひとことは任意です。
- **AI コーディングエージェント（Claude Code や Codex など）**: 「参加表明の PR を作って」と依頼します。[スキル](https://github.com/ymm-oss/daigirin-template/blob/HEAD/.agents/skills/create-entry-pr/SKILL.md)として用意しているので、Claude Code では `/create-entry-pr` でも実行できます。
- **シェル**: GitHub CLI にログインした状態で `bash .github/scripts/create-entry-pr.sh --name "表示名" --message "ひとこと"` を実行します。

ブランチ `entry/<GitHub ID>-<日時>` に空コミットを作成し、タイトルが `[エントリー] 表示名 (@GitHub ID)` のドラフト PR を作成します。執筆を始めるときは、このブランチに原稿を追加してください。複数の記事を書く場合は、記事ごとに参加表明 PR を作成してください。

なお、GitHub Actions で PR を作成するには、リポジトリの Settings > Actions > General > Workflow permissions で「Allow GitHub Actions to create and approve pull requests」を有効にしてください。

## PDF の生成方法

```shell
make run
```

🔖 [グローバル環境を可能な限り汚染せずに Markdown から組版の PDF を生成（ゆめみ大技林 '23）](https://zenn.dev/yumemi_inc/articles/afe7745cd62af2)
