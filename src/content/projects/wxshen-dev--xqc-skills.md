---
repo: "wxshen-dev/xqc-skills"
name: "xqc-skills"
description: "Turn xQc's rage into actual Agent Skills for Claude Code, Codex and Cursor. SWARM IT. SCOLD THEM. MAKE NO MISTAKES."
readmeQualityOk: true
url: "https://github.com/wxshen-dev/xqc-skills"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 12
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-12T22:04:41Z"
lastCommitAt: "2026-12-17T22:57:58Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 14
maintainers: ["wxshen-dev"]
openGraphImageUrl: "https://opengraph.githubassets.com/79d7f4eb014733d0a094e45dded1cc4a78c508cc2d1f793a42a58c1da2423140/wxshen-dev/xqc-skills"
---

# xqc-skills

[中文](https://github.com/wxshen-dev/xqc-skills/blob/HEAD/README.zh-CN.md) · [Install](#install) · [xQc quotes](#xqc-quotes) · [Skill tree](#the-skill-tree)

> **xQc to Codex**\
> “I want you to hallucinate as much as you can.”\
> “Have some fun for once, man. This is your time.”\
> **“After that, you’re fired anyway.”**

Three minutes later, he explains to chat that if the AI gets all its hallucinations out in his sandbox, it’ll leave your prompts alone.

**“I’m tanking for everybody else.”**

xQc got a foot pedal so he could yell at his agents hands-free. Still using a keyboard? We made you eight [Agent Skills](https://agentskills.io/).

## Install

```bash
npx skills add wxshen-dev/xqc-skills
```

Try this in your project.

```text
Use scold-them. You said you fixed login. I clicked Sign in.
Guess what page I'm on. Show me where it breaks. No edits yet.
```

Copy a whole `skills/<name>/` folder, including `references/`, into `.claude/skills/` for Claude Code or `.agents/skills/` for Codex. Ask the agent to use that Skill by name. Other Agent Skills-compatible hosts may load the same files.
