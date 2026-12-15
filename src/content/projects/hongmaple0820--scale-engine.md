---
repo: "hongmaple0820/scale-engine"
name: "scale-engine"
description: "Smart Organization SCALE Engine is an AI engineering scaffolding engine that provides a physical constraint layer for AI agents (Claude Code, Codex CLI, OpenCode, Cursor, Gemini CLI, etc.), ensuring that AI follows engineering standards during coding rather than relying on the \"self-discipline\" of prompts."
originalDescription: "智能组织 SCALE Engine 是一个 AI 工程化脚手架引擎，为 AI Agent（Claude Code、Codex CLI、OpenCode、Cursor、Gemini CLI 等）提供物理约束层，确保 AI 在编码过程中遵循工程规范，而不是依赖提示词的\"自律\"。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/hongmaple0820/scale-engine"
homepage: "https://scale-os.hongmaple.top/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [92]
stars: 64
forks: 8
openIssues: 6
closedIssues: 3
watchers: 0
contributors: 6
recentReleases: 0
createdAt: "2026-05-02T02:31:28Z"
lastCommitAt: "2026-12-15T10:03:17Z"
lastReleaseAt: "2026-06-13T22:08:27Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 82
undervaluedScore: 35
maintainers: ["hongmaple0820", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/bd158949a699add21dfaddffdaeb546ce26def4e81fc4613db106a385b777a37/hongmaple0820/scale-engine"
---

# SCALE Engine v0.59.0

## Customer Installation Entry

When first integrating into a project, prefer a single main command:

```bash
cd your-project
npx -y @hongmaple0820/scale-engine@latest install --dir .
```

When installed globally:

```bash
cd your-project
scale install --dir .
```

`scale install` uniformly handles project detection, standardized numbering selection, Git repository preparation, workflow initialization, third-party capability planning/confirmation, installation progress display, error feedback, and acceptance summary. For newly created repositories, after installation it commits only `.gitignore` and explicitly generated configuration files, and does not automatically include the user's existing files; for existing repositories and parent repositories, the staging area, commits, and ignore rules remain unchanged. If Git identity is missing, the installation result is retained and the user is prompted to commit manually, without fabricating an identity. CI/temporary environments can use `--no-git` to skip Git operations. The underlying `scale init`, `scale setup`, and `scale setup --verify` remain available for advanced maintenance and CI split steps.
