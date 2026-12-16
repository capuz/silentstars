---
repo: "samjd-zz/linkedin_ssi_booster"
name: "linkedin_ssi_booster"
description: "An adaptive continually learning hybrid RAG Agent for content, curation, and persona growth. It combines spaCy-based NLP, a persona graph, BM25 retrieval, a truth gate, confidence scoring, and local memory to generate, curate, rank, and route posts with more control than a basic AI writer workflow."
readmeQualityOk: true
url: "https://github.com/samjd-zz/linkedin_ssi_booster"
language: "Python"
languages: ["Python"]
languagePcts: [99]
stars: 37
forks: 5
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 1
createdAt: "2026-03-17T14:55:30Z"
lastCommitAt: "2026-12-16T02:07:45Z"
lastReleaseAt: "2026-12-11T21:28:28Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 89
undervaluedScore: 44
maintainers: ["samjd-zz"]
openGraphImageUrl: "https://opengraph.githubassets.com/310b1c03931e727aefb8fbaecf0af1a7db4e41c20ca7fc5813e89056152df7fe/samjd-zz/linkedin_ssi_booster"
fundingLinks: ["GITHUB:https://github.com/samjd-zz", "BUY_ME_A_COFFEE:https://buymeacoffee.com/samjd42"]
---

# SSI Booster - 🦄 - POWERED - 💪 - by Buffer.com!

### 🗾 概要 (Overview)

**LinkedIn SSI Booster** は、ペルソナの知識とRSS記事をもとに投稿案を作り、Bufferでレビューや予約投稿を行うツールです。ブランド構築、適切な相手の発見、知見を通じた交流、関係づくりというSSIの4指標を支援します。

- **ハイブリッド検索と根拠検証** — BM25、Model2Vec、NetworkXで根拠を検索し、Truth GateがspaCyやDerivative of Truth（DoT）を使って、裏付けのない主張を除きます。
- **ペルソナと公開結果からの学習** — ペルソナグラフ、ドメイン知識、記事から得た事実、ナラティブメモリを生成に活用します。公開結果を次の候補選びに反映し、`--avatar-explain` や `--dot-report` で判断の根拠を確認できます。
- **レビューと公開の振り分け** — 信頼度ポリシーに従って、投稿の予約、Buffer Ideasでのレビュー、公開の見送りを判断します。
- **ローカル実行** — Ollamaで文章や歌詞を生成します。Piperでの読み上げ、FLUX.1での画像生成、PostgreSQLへの二重書き込みも利用できます。
