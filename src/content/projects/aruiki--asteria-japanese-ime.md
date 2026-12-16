---
repo: "aruiki/Asteria-Japanese-IME"
name: "Asteria-Japanese-IME"
description: "A Windows Japanese input method based on Google Japanese Input (Mozc), where an LLM reads the context to choose kanji."
originalDescription: "Google日本語入力（Mozc）ベースで、LLMが文脈を読んで漢字を選ぶ Windows の日本語入力。"
descriptionLang: "ja"
readmeQualityOk: true
url: "https://github.com/aruiki/Asteria-Japanese-IME"
homepage: "https://www.stemstudio.jp/asteria"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [60, 29]
topics: ["japanese", "japanese-ime", "local-ai", "vulkan", "windows", "ime", "japanese-kana", "japanese-kanji", "japanese-language", "asteria"]
stars: 13
forks: 1
openIssues: 0
closedIssues: 11
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-09-28T16:42:41Z"
lastCommitAt: "2026-12-16T14:42:06Z"
lastReleaseAt: "2026-09-30T18:23:59Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 60
maintainers: ["aruiki"]
openGraphImageUrl: "https://opengraph.githubassets.com/3b8d2d7338c26550c8466e4e88e718326c4d3e3511f2d71cae14a3afdbacbb5c/aruiki/Asteria-Japanese-IME"
---

A Windows Japanese input method based on Google Japanese Input (Mozc), where an LLM (large language model) reads the context to choose kanji.<br>
  Completely free and open source. <sub>(Not an official Google product)</sub>

---

Typing Japanese in romaji directly into AI chats has become widespread. You can keep typing without selecting conversion candidates, and the AI infers your typos, so your train of thought isn't interrupted.

However, this only works inside the AI chat box. The typed text is sent to an AI over the internet, and it can't be used in email or Word.

Asteria（アステリア）brings that comfort to **all apps on Windows**. Type in romaji and press Space, and an LLM on your PC reads the preceding text and chooses kanji that fit the context.

## How it differs from a usual IME

The way you type is the same as before: Space to convert, Enter to confirm. What differs is the first candidate shown when you press Space.
