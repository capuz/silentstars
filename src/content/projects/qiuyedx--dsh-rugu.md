---
repo: "QiuYeDx/dsh-rugu"
name: "dsh-rugu"
description: "如故: a DeepSeek Harness memory plugin. It lets the Agent be like a real person who has only one life and is the same her wherever she goes (public beta)"
originalDescription: "如故：DeepSeek Harness 记忆插件。让 Agent 像一个真实存在的人，只有一段人生，到哪儿都是同一个她（公开 beta）"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/QiuYeDx/dsh-rugu"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [98]
topics: ["agent-memory", "deepseek-harness", "dsh-plugin", "memory"]
stars: 11
forks: 0
openIssues: 3
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 7
createdAt: "2026-11-09T14:56:14Z"
lastCommitAt: "2026-12-18T09:53:11Z"
lastReleaseAt: "2026-12-18T09:55:27Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 69
undervaluedScore: 42
maintainers: ["QiuYeDx"]
openGraphImageUrl: "https://opengraph.githubassets.com/9051572288dd6fbcd1d56937ffe362714e3b8706e9ca4034353faf78442915c3/QiuYeDx/dsh-rugu"
---

[快速开始](#快速开始) · [确认生效](#确认记忆生效了) · [怎么运作](https://github.com/QiuYeDx/dsh-rugu/blob/HEAD/docs/图解.md) · [花费](https://github.com/QiuYeDx/dsh-rugu/blob/HEAD/docs/花费.md) · [反馈问题](https://github.com/QiuYeDx/dsh-rugu/issues)

## Introduction

Rugu (`dsh-rugu`) is a DeepSeek Harness (DSH) memory plugin. It aims to do one thing: **let the Agent be like a real person, with its own memory and only one life.**

Other memory plugins record “you”: your preferences and what you have said. Rugu records “what she has experienced herself”: where she was, who told her, who was present, and what she thought. Events in QQ groups, QQ private chats, DSH desktop (and entry points connected by other plugins) all go into the same memory. Before replying, she recalls some of it the way a person would, then judges for herself whether it can be said here.

Being multi-person, multi-occasion, and not blurting out what she knows are all results of “having only one life,” not separately added features.

> The DSH layer underneath still consists of multiple sessions. Rugu unifies her experiences and memory, not merges those sessions into one.

Currently in public beta.

## Features

**Remembering**
