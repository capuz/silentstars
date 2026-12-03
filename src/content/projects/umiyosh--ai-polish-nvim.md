---
repo: "umiyosh/ai-polish.nvim"
name: "ai-polish.nvim"
description: "Proofread and polish prose in Neovim with Gemini"
readmeQualityOk: true
url: "https://github.com/umiyosh/ai-polish.nvim"
language: "Lua"
languages: ["Lua"]
languagePcts: [100]
topics: ["ai", "gemini", "neovim", "neovim-plugin", "nvim", "nvim-plugin", "proofreading", "writing"]
stars: 6
forks: 0
openIssues: 6
closedIssues: 20
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-09-23T14:37:42Z"
lastCommitAt: "2026-12-03T02:53:58Z"
lastReleaseAt: "2026-12-01T15:17:24Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 93
undervaluedScore: 58
maintainers: ["umiyosh"]
openGraphImageUrl: "https://opengraph.githubassets.com/59fa69a8615d595d419f9060faa29467e14e3270db07ce5ea646eb5e3e05c7c0/umiyosh/ai-polish.nvim"
---

# ai-polish.nvim

English | [日本語](https://github.com/umiyosh/ai-polish.nvim/blob/HEAD/README.ja.md)

**Write in Neovim. Let Gemini review. You decide what changes.**

Run `:AiPolish` on a visual selection or the whole buffer. Gemini's findings show up as underlines in the text, and a floating window walks you through them one at a time: the original span, up to three replacements, and the reason. Your text changes only when you accept a suggestion.

## Why ai-polish.nvim?

Many AI writing tools rewrite the selection and leave you to compare the new text with the old. ai-polish.nvim uses the model as a reviewer instead.
