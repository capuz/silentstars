---
repo: "Firstp1ck/pi-coding-agent-forge"
name: "pi-coding-agent-forge"
description: "Extensions, skills, prompts, themes, and developer tools for the Pi coding agent."
readmeQualityOk: true
url: "https://github.com/Firstp1ck/pi-coding-agent-forge"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [61]
topics: ["bun", "extensions", "npm", "npm-packages", "packages", "pi-agent", "pi-agent-extension", "pi-extensions", "bun-packages", "pi"]
stars: 102
forks: 26
openIssues: 1
closedIssues: 18
watchers: 1
contributors: 8
recentReleases: 0
createdAt: "2026-05-02T19:38:52Z"
lastCommitAt: "2026-12-12T18:57:39Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 98
undervaluedScore: 37
maintainers: ["Firstp1ck"]
openGraphImageUrl: "https://opengraph.githubassets.com/59c92c414947702cba4eedde504a73ce0855129196144cfc305cee5f7999d655/Firstp1ck/pi-coding-agent-forge"
fundingLinks: ["GITHUB:https://github.com/Firstp1ck"]
discussionCount: 2
---

# Pi Coding Agent Forge

A collection of practical add-ons for the [Pi coding agent](https://www.npmjs.com/package/@earendil-works/pi-coding-agent).

You can add a browser interface, safer workflows, local documentation search, reusable skills, prompts, themes, and small quality-of-life tools. Install only the pieces that are useful to you.

## Start here

Most packages can be installed directly through Pi:

```bash
pi install npm:@firstpick/<package-name>
```

Open a package below for its exact install command and a short usage guide.

## Use this checkout with OMP

Pi and Oh My Pi maintain separate package links. Linking a package in Pi does not make it available in OMP. From this repository root, link each package that documents OMP support. For example:

```bash
omp plugin link "$PWD/pi-skill-acceptance-tester"
omp read skill://acceptance-tester
```

The second command displays the installed skill instructions. Start a fresh OMP session to use the skill in a conversation. OMP 19.2.1 stores this link for your user, so it works across projects. Keep the checkout at the linked path.
