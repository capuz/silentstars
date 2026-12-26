---
repo: "ouli-1242/dsh-plugin-tool-management"
name: "dsh-plugin-tool-management"
description: "A settings panel that centrally manages MCP, skills, memory, subagents, prompts and archived sessions. Customize scene combinations to switch the whole environment with one scene. The Agent can also operate this plugin for you."
originalDescription: "一个设置面板，统一管理 MCP、技能、记忆、子智能体、提示词和归档会话；可自定义搭配场景，一个场景即可切换整个环境；Agent也能帮你操作这个插件。 | One settings panel managing MCP, skills, memory, subagents, prompts and sessions; customize scene combos to switch the whole environment; the Agent can also operate this plugin for you."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/ouli-1242/dsh-plugin-tool-management"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [63, 37]
topics: ["dsh-plugin", "dsh", "deepseek-harness", "agent-tools", "configuration", "mcp", "plugin", "typescript"]
stars: 64
forks: 8
openIssues: 3
closedIssues: 22
watchers: 1
contributors: 6
recentReleases: 10
createdAt: "2026-09-12T05:29:48Z"
lastCommitAt: "2026-12-26T23:38:50Z"
lastReleaseAt: "2026-10-15T17:33:32Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 96
undervaluedScore: 40
maintainers: ["ouli-1242"]
openGraphImageUrl: "https://opengraph.githubassets.com/6460216269263d193cd326aea13be9fe14c68ec7736b6bdc34f3d35e2844934f/ouli-1242/dsh-plugin-tool-management"
---

Manage DeepSeek Harness's MCP, skills, subagents, prompts, memory, and archived sessions in one panel. Combine them into a set, which is a **scene**. One click switches the whole set, and exiting restores it from a snapshot.

```sh
dsh plugin --profile web add dsh-plugin-tool-management@latest      # browser version
dsh plugin --profile desktop add dsh-plugin-tool-management@latest  # desktop version
```

After installing, hard-refresh the browser (Cmd/Ctrl+Shift+R) or restart the desktop app, then open **Settings → Tool Management**. For the desktop version, open the app once and fully quit it before running the command. If the installed version isn't the latest, it's usually mirror lag or pnpm's `minimumReleaseAge`. Pin an exact version number (`@0.X.X`) to work around it.

---

## Core Highlights

## Demo

The player won't start (login state is occasionally blocked by the browser's CSP)? [Watch the same file directly](https://github.com/user-attachments/assets/ff3111c3-4228-45b7-9e28-b85dc60fb6b3).

Every interface in the video is a real device screenshot. No UI was redrawn.

Background music: Kevin MacLeod, "Limit 70", [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
