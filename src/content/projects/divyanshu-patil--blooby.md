---
repo: "divyanshu-patil/blooby"
name: "blooby"
description: "full fledged grok bot style mascot animator"
readmeQualityOk: true
url: "https://github.com/divyanshu-patil/blooby"
homepage: "https://blooby-editor.vercel.app"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [95]
stars: 9
forks: 3
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-08-23T22:07:33Z"
lastCommitAt: "2026-12-22T20:22:44Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 96
undervaluedScore: 53
maintainers: ["divyanshu-patil"]
openGraphImageUrl: "https://opengraph.githubassets.com/c41ca3396a068401d789312f7a847fe779321fc1b0c886864d180b9ef0d1ae70/divyanshu-patil/blooby"
---

A command line for agents, a studio for people, and one text file between them.

## For coding agents

A character is one text file, so an agent can write it, look at it, fix it and ship it without opening an app. The command line
gives it eyes: `look` puts any moments in one small picture, and `critique` says in words what is wrong. What comes out is a component
that answers to your app: props, the pointer, taps.

```bash
npx @divyanshu-patil/blooby init                                        # a skill for Claude Code, Codex, Cursor and others
npx @divyanshu-patil/blooby new hoot.bloobypuppet --from hoot           # start from one that works, or from nothing
npx @divyanshu-patil/blooby look hoot.bloobypuppet 0..1s/200ms --do "cover@100ms" -o look.png
npx @divyanshu-patil/blooby critique hoot.bloobypuppet
npx @divyanshu-patil/blooby export hoot.bloobypuppet --format react -o src/
```

```tsx
<Hoot cover={typingPassword} />
```

It works offline and needs no account. The skill holds what we know about motion: joints, timings, a figure with a wave, a jump and a
walk to start from. An agent that gets stuck can tell us with `blooby report`.
