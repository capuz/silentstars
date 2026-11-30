---
repo: "justjavac/glitch-token"
name: "glitch-token"
description: "A glitch token catalog for LLMs: it collects publicly documented anomalous tokens from the tokenizers of various LLMs, with their anomalous behaviors, sources, and reproduction links. A curated catalog of LLM glitch tokens."
originalDescription: "大模型故障 token（glitch token）资料库：收录各 LLM 分词器中已公开记录的异常 token，附异常表现、来源与复现链接。A curated catalog of LLM glitch tokens."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/justjavac/glitch-token"
homepage: "https://glitch-token.denohub.com"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
topics: ["bpe", "gpt-3", "gpt-4", "large-language-models", "llm", "nextjs", "openai", "tokenization", "tokenizer", "typescript"]
stars: 18
forks: 2
openIssues: 0
closedIssues: 3
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-07-25T07:34:48Z"
lastCommitAt: "2026-11-30T12:38:08Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 87
undervaluedScore: 22
maintainers: ["justjavac"]
openGraphImageUrl: "https://opengraph.githubassets.com/3182ab8febf04efdcfa70b96bc550752b63031d36d6565e9d48e311ff2991836/justjavac/glitch-token"
---

# Glitch Token

> Glitch token catalog: **115** publicly documented anomalous tokens covering **22 model families**, each with specific anomalous behavior, sources, and reproduction links.

**Online → <https://glitch-token.denohub.com>** (Chinese / English bilingual)

---

With only one token sent, ChatGPT “misidentified characters” for three consecutive turns, and its chain of thought went completely out of control:

[View full conversation](https://chatgpt.com/share/6a4473c4-143c-83ea-ba00-8638a7728540) · [Corresponding catalog entry](https://glitch-token.denohub.com/zh/tokens/geizhuren-liuyan)

## What are glitch tokens?

Glitch tokens are “faulty input units” in an LLM's vocabulary. Because of anomalies in the training data (Reddit usernames, crash logs, garbled text, spam pages), they were captured into the tokenizer corpus and merged into tokens, yet they almost never appear in the model's training data, so their embedding vectors were never truly trained.
