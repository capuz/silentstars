---
repo: "aruiki/Asteria-Japanese-IME"
name: "Asteria-Japanese-IME"
description: "A Windows Japanese input method based on Google Japanese Input (Mozc) in which an LLM (large language model) reads the surrounding context to choose kanji."
originalDescription: "Google日本語入力（Mozc）ベースで、LLMが文脈を読んで漢字を選ぶ Windows の日本語入力。"
descriptionLang: "ja"
readmeQualityOk: true
url: "https://github.com/aruiki/Asteria-Japanese-IME"
homepage: "https://www.stemstudio.jp/asteria"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [59, 30]
topics: ["japanese", "japanese-ime", "local-ai", "vulkan", "windows", "ime", "japanese-kana", "japanese-kanji", "japanese-language", "asteria"]
stars: 19
forks: 2
openIssues: 2
closedIssues: 18
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-09-28T16:42:41Z"
lastCommitAt: "2026-12-29T10:24:49Z"
lastReleaseAt: "2026-09-30T18:23:59Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 50
maintainers: ["aruiki"]
openGraphImageUrl: "https://opengraph.githubassets.com/8461b1712268fa00fc8ea4f3cecd4e6a1cd1cd48dcde00e9b6ee62c1e871b31c/aruiki/Asteria-Japanese-IME"
---

A Windows Japanese input method based on Google Japanese Input (Mozc) in which an LLM (large language model) reads the surrounding context to choose kanji.<br>
  Completely free and open source. <sub>(Not an official Google product)</sub>

---

A way of writing Japanese has spread in AI chats: typing Japanese in romaji as is. You can keep typing without choosing conversion candidates, and the AI infers your typos, so your train of thought doesn't break.

However, this only works inside the AI chat box. The text you type is sent to an AI across the internet, and it can't be used in email or Word.

Asteria (アステリア) brings that comfort to **all apps on Windows**. Type in romaji and press Space, and an LLM on your PC reads the text up to the preceding sentence and selects kanji that fit the context.

## How it differs from a typical IME

The way you type is the same as before: convert with Space, confirm with Enter. What differs is the first candidate shown when you press Space.
