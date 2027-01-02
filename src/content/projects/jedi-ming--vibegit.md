---
repo: "Jedi-ming/vibegit"
name: "vibegit"
description: "Git checkpoints for AI coding agents. Save uncommitted changes and new files, restore one file or rewind locally. Optional self-hosted Git server with MCP."
readmeQualityOk: true
url: "https://github.com/Jedi-ming/vibegit"
homepage: "https://jedi-ming.github.io/vibegit/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [99]
topics: ["ai-agents", "ai-coding", "checkpoints", "code-hosting", "developer-tools", "git", "git-notes", "mcp", "mcp-server", "merge-queue"]
stars: 4
forks: 1
openIssues: 1
closedIssues: 2
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-12-25T14:24:46Z"
lastCommitAt: "2027-01-01T09:03:03Z"
lastReleaseAt: "2026-12-25T14:28:39Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 91
undervaluedScore: 38
maintainers: ["Jedi-ming", "OussamaBouali88"]
openGraphImageUrl: "https://opengraph.githubassets.com/860e2d876f3da97538ede51b0e0820e18c80f16e2ef06025ea3e86de94f07196/Jedi-ming/vibegit"
discussionCount: 1
promoted: true
---

# VibeGit

**Save your uncommitted work before an AI coding agent edits it.** Restore selected edits or a file with Git, or rewind the whole workspace with VibeGit.

AI 改代码前，先给未提交的工作区存一份快照。改坏了，可以只还原一段代码、取回一个文件，或回到检查点。

## Try the demo

With **Node.js 24+** and **Git 2.28+**, run this from a directory where you want to clone VibeGit. The demo needs no account, server, API key or `npm install`.

```bash
git clone --depth 1 https://github.com/Jedi-ming/vibegit.git
cd vibegit
npm run demo
```

The demo creates a temporary Git repository. It stages one version of `slug.js`, keeps a newer edit in the working tree and adds an untracked `example.js`. Watch for these two lines.

```text
3  Simulated AI edit      FAIL  helloworld (missing hyphen)
4  Rewind                 PASS  hello-world (both files restored)
```

The first failure is deliberate. [The script](https://github.com/Jedi-ming/vibegit/blob/HEAD/scripts/demo.js) checks the restored output, the original branch tip and a backup of the broken edit, then removes the temporary repository. No model runs during the demo.
