---
repo: "TMHSDigital/Blender-Developer-Tools"
name: "Blender-Developer-Tools"
description: "Correct bpy for AI agents: Blender Python skills, rules and smoke-tested examples for Blender 5.2 LTS and 4.5 LTS, installable as a Claude Code and Cursor plugin."
readmeQualityOk: true
url: "https://github.com/TMHSDigital/Blender-Developer-Tools"
homepage: "https://tmhsdigital.github.io/Blender-Developer-Tools/"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["ai-coding-agents", "blender", "blender-addon", "blender-python", "bmesh", "bpy", "claude-code", "cursor", "developer-tools", "geometry-nodes"]
stars: 25
forks: 14
openIssues: 17
closedIssues: 287
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-04-26T14:26:22Z"
lastCommitAt: "2026-12-22T20:13:13Z"
lastReleaseAt: "2026-06-18T01:15:51Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "funded", "fork_magnet"]
healthScore: 98
undervaluedScore: 57
maintainers: ["TMHSDigital", "github-actions[bot]", "jay23606"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1221667786/d90a2290-8ea9-490d-ac5c-f936ce86c53d"
fundingLinks: ["GITHUB:https://github.com/TMHSDigital"]
discussionCount: 0
---

&nbsp;&bull;&nbsp; <a href="https://tmhsdigital.github.io/Blender-Developer-Tools/gallery/"><strong>Gallery</strong></a>
  &nbsp;&bull;&nbsp; <a href="skills/">Skills</a>
  &nbsp;&bull;&nbsp; <a href="#using-rules-in-cursor">Rules</a>
  &nbsp;&bull;&nbsp; <a href="#using-the-templates">Templates</a>
  &nbsp;&bull;&nbsp; <a href="snippets/">Snippets</a>
  &nbsp;&bull;&nbsp; <a href="#examples-and-showcase">Examples</a>
  &nbsp;&bull;&nbsp; <a href="ROADMAP.md">Roadmap</a>
  &nbsp;&bull;&nbsp; <a href="CHANGELOG.md">Changelog</a>

Install it in Claude Code ([Cursor](#cursor) and [other agents](#other-agents) are below):

```text
/plugin marketplace add TMHSDigital/Blender-Developer-Tools@plugin-dist
/plugin install blender-developer-tools@blender-developer-tools
```

## What it fixes

AI agents learned `bpy` from years of older code, so they write calls that Blender has since removed. The skills and rules here steer them to the form that works:
