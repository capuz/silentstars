---
repo: "Lenonss/DSH_VsCodeMode"
name: "DSH_VsCodeMode"
description: "VSCode-style coding inside DeepSeek Harness: Monaco editor, agent diff review (Keep/Undo/archive), LSP intelligence, DAP debugging, SVN integration"
originalDescription: "VSCode-style coding inside DeepSeek Harness: Monaco editor, agent diff review (Keep/Undo/archive), LSP intelligence, DAP debugging, SVN integration"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Lenonss/DSH_VsCodeMode"
homepage: "https://www.npmjs.com/package/dsh-vscode-mode"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [90]
topics: ["deepseek-harness", "deepseek-harness-plugin", "deepseek-harness-plugins", "code-review", "diff", "dsh", "dsh-plugin", "editor", "monaco", "monaco-editor"]
stars: 38
forks: 6
openIssues: 10
closedIssues: 11
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-08-20T04:07:27Z"
lastCommitAt: "2026-12-14T09:49:46Z"
lastReleaseAt: "2026-08-21T03:59:10Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 69
undervaluedScore: 38
maintainers: ["Lenonss"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1340266494/d955648c-2c3c-4254-94b3-378697cefe97"
---

# dsh-vscode-mode

> VSCode-style coding experience on DSH: Monaco file editor + agent diff review + LSP intelligence.
> Refactored from `@dsh-external/dsh-edit-review`.

- 📝 **Side-by-side editing**: DSH 0.1.5+ official right Sidebar, with AI chat and file editing on the same screen
- 🔍 **Diff review**: Only tracks files that AI file tools actually modified. Once AI changes a file, a window opens; changes made in that window by Unity, scripts, and editor saves are merged into the same diff. After Keep / Undo is handled, the window closes, and later changes are no longer recorded. State persists across restarts, and all conversations in the same workspace share the list and decisions.
- 🧠 **LSP intelligence**: Go to definition / Find references / Peek with multiple-result selection / Smart completion (comment index) / Signature help
- 🐞 **Breakpoint debugging**: Generalized DAP bridge, inline breakpoints, `.dsh/launch.json`, four-section debug panel
- ⌨️ **Command palette**: `Ctrl+Shift+P`, 19 commands ready to use, programmable extensions

**Install**: `npm i dsh-vscode-mode` (requires DSH 0.1.5+; restart DSH after installing) → see [Install](#安装).
