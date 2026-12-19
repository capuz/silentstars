---
repo: "ratneshjha/local-director"
name: "local-director"
description: "Turn a story into a storyboard, stills and AI video clips with ComfyUI and a local LLM"
readmeQualityOk: true
url: "https://github.com/ratneshjha/local-director"
language: "Python"
languages: ["Python", "HTML"]
languagePcts: [69, 31]
topics: ["ai-video", "comfyui", "filmmaking", "filmmaking-tools", "flask", "ideogram", "minimax", "ollama", "qwen-image", "storyboard"]
stars: 67
forks: 11
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2026-12-15T04:06:28Z"
lastCommitAt: "2026-12-19T16:49:04Z"
lastReleaseAt: "2026-12-17T16:33:12Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 23
maintainers: ["ratneshjha"]
openGraphImageUrl: "https://opengraph.githubassets.com/5ff9c9bedc6ae04be876d1cddba53b8c69a5e842ad43db40b22a81b2829f3a4c/ratneshjha/local-director"
---

# Local Director

Turn a story into a storyboard, stills and AI video clips with ComfyUI and a local LLM.

Your story -> beats -> dialogue -> stills -> MiniMax H3 clips in ComfyUI -> one finished film.

## What it does
- **Plans the film.** The writer reads your story and splits it into beats (scenes). In narrative mode it decides how many scenes the story needs; in timer mode you choose the length.
- **Writes the dialogue** (Hindi by default, any language) and keeps each scene's speech to about 10 seconds, the most one video clip can carry. Longer exchanges are split into several scenes: the speaker, the reply, a cutaway.
- **Keeps the cast consistent.** Add photos of your characters and places, at several ages if needed. Each scene picks the right ones. A group photo can stand in for several people at once, and a costume plan keeps every character's clothes the same until the story changes them.
- **Makes the stills** with Qwen-Image 2.1, P-H3 or Ideogram. The writer writes each scene's image prompt in the format that model expects.
- **Makes the video clips** with a MiniMax H3 workflow in ComfyUI, then joins them into one film.
