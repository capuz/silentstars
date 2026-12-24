---
repo: "biugle/gitgt"
name: "gitgt"
description: "GitGT Git Turbo - An ultra-lightweight, elegant Git GUI tool. Easily manage everything in Git (aiming for VsCode/SourceTree/GitKraken)."
originalDescription: "GitGT Git Turbo 一款超级轻量优雅的 Git GUI 工具 轻松管理 Git 的一切（向 VsCode/SourceTree/GitKraken 看齐）"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/biugle/gitgt"
homepage: "https://gitgt.biugle.cn"
language: "TypeScript"
languages: ["TypeScript", "Rust"]
languagePcts: [68, 26]
topics: ["git-graph", "git-gui", "git-guide", "sourcetree", "gitgt", "gitkraken", "git-agent", "git-flow", "git-repository", "git-workflow"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 7
recentReleases: 10
createdAt: "2026-12-02T05:58:44Z"
lastCommitAt: "2026-12-24T10:49:45Z"
lastReleaseAt: "2026-12-14T08:24:27Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 61
maintainers: ["pandaoh", "github-actions[bot]", "ilemon18"]
openGraphImageUrl: "https://opengraph.githubassets.com/4e663ab2d6992ebf0847ffe61b8f54c362eee4caf78b7cd2fcf784bd41ededa5/biugle/gitgt"
---

GitGT is a lightweight Git graphical client for macOS and Windows. Manage repositories, branches, commits, diffs and worktrees in a clean workspace, and complete everyday Git operations.

## Why GitGT

- **Lightweight architecture**: Uses the system WebView and your installed Git. Git pages load on demand, long lists use virtual scrolling, and inactive projects reclaim history, diffs and images. Reads are cancellable and bounded; Git write operations keep validation and lock protection.
- **Multiple repositories and windows**: Two-level grouping and project tabs support dragging, pinning and sorting. Switch projects within one window, or open a project or an entire group of repositories independently. Optional macOS menu bar icon; ten monochrome icons can be changed at any time; open projects, terminals and folders directly.
- **Clear Git workflow**: Stage, commit, Fetch, Pull, Push, branches, tags, stash, merge, rebase, cherry-pick, revert, submodules and subtrees. Regular new commits run project hooks by default; when rewriting or consolidating committed history, hooks are bypassed once. After a blocking hook fails, a one-time recovery for the corresponding operation is offered.
