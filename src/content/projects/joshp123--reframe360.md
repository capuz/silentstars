---
repo: "joshp123/reframe360"
name: "reframe360"
description: "Lets an AI agent edit Insta360 360° video without Insta360 Studio. MCP server and command line."
readmeQualityOk: true
url: "https://github.com/joshp123/reframe360"
homepage: "https://jjpcodes.com/projects/reframe360/"
language: "Python"
languages: ["Python", "Swift", "Nix"]
languagePcts: [54, 24, 22]
topics: ["360-video", "ai-agents", "claude-code", "codex", "ffmpeg", "insta360", "mcp-server", "video-editing"]
stars: 5
forks: 4
openIssues: 2
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 6
createdAt: "2026-11-23T11:20:17Z"
lastCommitAt: "2026-12-26T20:44:57Z"
lastReleaseAt: "2026-12-26T20:23:11Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 76
undervaluedScore: 65
maintainers: ["joshp123", "rippe77"]
openGraphImageUrl: "https://opengraph.githubassets.com/301dbd0e307dd9aa60edcdf9e44b3b857e03cf0bc6a98197533b30c319423ebd/joshp123/reframe360"
---

# reframe360

Lets an AI agent inspect, track, stabilise, reframe, and export raw 360° video from Insta360 cameras (X4, X4 Air, X5, X6) over [MCP](https://modelcontextprotocol.io) or the command line, without Insta360 Studio.

https://github.com/user-attachments/assets/459e4abf-515b-4c0b-a3a0-ab3377f56ac9

[4K on YouTube](https://youtu.be/Z4CS9c43VTE)

Give an agent raw `.insv` and `.lrv` recordings. It scouts whole folders with adaptive contact sheets, inspects exact frames with IMU telemetry, tracks subjects across the 360° sphere, authors one editable `shot.json` with independent curves for timing and camera motion, validates optical and framing risks before rendering, and exports 10-bit ProRes 422 HQ (`.mov`) masters or H.264 (`.mp4`) viewing copies with mandatory post-export verification.
