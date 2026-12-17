---
repo: "ChloeVPin/Wat"
name: "Wat"
description: "Type wat after a terminal failure. A hand-drawn panel explains what broke, fixes it with one click, and teaches you the command. Built with OpenUI."
readmeQualityOk: true
url: "https://github.com/ChloeVPin/Wat"
homepage: "https://ohwat.vercel.app"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [84]
topics: ["buildathon", "cli", "developer-tools", "electron", "generative-ui", "hand-drawn", "learn-to-code", "llm", "openui", "react"]
stars: 8
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 6
createdAt: "2026-12-10T14:32:39Z"
lastCommitAt: "2026-12-17T22:59:10Z"
lastReleaseAt: "2026-12-17T20:51:08Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 58
maintainers: ["ChloeVPin"]
openGraphImageUrl: "https://opengraph.githubassets.com/cd3be899611f79c08e6ea315bd88eeb9695bbe06d5cf80f41db69fbdbe180ec8/ChloeVPin/Wat"
---

# wat

**A command fails. You type `wat`. One hand-drawn screen fixes it, with real buttons. Not a chat.**

**Site: [ohwat.vercel.app](https://ohwat.vercel.app)** · the demo runs at [/demo](https://ohwat.vercel.app/demo).

_The web demo, recorded screens and real clicks: a taken port freed and the command run again, then a
question typed in the terminal and 41.2 GB of stale build output moved to the Trash. Each change asks
first, naming what it touches. ([MP4](https://github.com/ChloeVPin/Wat/blob/HEAD/docs/demo.mp4))_

## Try it

**In your browser: [the wat demo](https://ohwat.vercel.app/demo)**, a simulated machine. Nothing touches your computer.

Or run the same demo locally (Node 22, pnpm 10: `corepack enable`):

```sh
git clone https://github.com/ChloeVPin/Wat && cd Wat
pnpm install
pnpm demo            # http://127.0.0.1:5199
```

Type `wat` in the fake terminal, or pick a bad moment under it. With no model set the demo replays
recorded screens and its footer says "Recorded response". Set `WAT_API_KEY`, `WAT_BASE_URL` and
`WAT_MODEL` (any OpenAI-compatible, Responses or Anthropic endpoint) and a live model draws them.
