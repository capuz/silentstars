---
repo: "RoXsaita/capcut-editor-cli"
name: "capcut-editor-cli"
description: "Transactional CLI for editing native CapCut projects while keeping cuts, layouts, audio, and effects editable."
readmeQualityOk: true
url: "https://github.com/RoXsaita/capcut-editor-cli"
language: "JavaScript"
languages: ["JavaScript", "Python"]
languagePcts: [75, 22]
topics: ["agentic-workflows", "ai-agents", "automation", "capcut", "cli", "ffmpeg", "macos", "video-editing"]
stars: 8
forks: 1
openIssues: 1
closedIssues: 7
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-08-24T19:36:59Z"
lastCommitAt: "2026-12-25T03:04:25Z"
lastReleaseAt: "2026-09-01T19:41:13Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 93
undervaluedScore: 52
maintainers: ["RoXsaita", "dependabot[bot]", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/9e7619d4698b2f96601792898187309c67098c68da92aa05f22b6064022baabf/RoXsaita/capcut-editor-cli"
---

# capcutctl

**Your AI agent edits real CapCut projects, and they stay editable.**

Hand a coding agent (Claude Code, Codex, any agent with a shell) a raw talking-head take and a
screen recording. Through `capcutctl` it cuts the A-roll, lays out the shots, adds captions,
motion graphics and sound, checks the result, and hands you back a **native CapCut project**.
Every clip, mask, keyframe and caption is still there to change by hand.

macOS · CapCut Desktop · Node 20+ · MIT · unofficial, not affiliated with ByteDance or CapCut

## What the agent runs

Real output from the same project, replayed. Nothing here is mocked: each clip is the command's
own text, with passing gate checks collapsed into one line.

**`build` turns a cut into an edit, and it is still a CapCut project.** The timeline right
after the A-roll cut, then after the build: proof shots, split and full-frame scenes, graphics,
sound, music and 113 caption clips, each on its own native track.

**`gate` refuses to call it done.** On the cut alone it fails, and every FAIL names what is
missing (the hook, the proof, captions, the ending) and how to fix it. Exit 1 stops the agent.
