---
repo: "tinyfroggy/twlint"
name: "twlint"
description: "Open source Tailwind CSS CLI for full-project diagnostics and canonical class suggestions."
readmeQualityOk: true
url: "https://github.com/tinyfroggy/twlint"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
stars: 5
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-04-10T19:51:32Z"
lastCommitAt: "2026-12-16T14:45:41Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 95
undervaluedScore: 64
maintainers: ["tinyfroggy", "dependabot[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/0de34054db40d86cc4c7a1d14129c30069f81f4e86a88e68a637be15064d1c9f/tinyfroggy/twlint"
---

# twlinter

**The Tailwind CSS linter that finds every non-canonical class and tells you
exactly what to replace it with.**

```text
h-[350px]                                      →  h-87.5
text-sm leading-5                              →  text-sm/5
overflow-hidden text-ellipsis whitespace-nowrap →  truncate
```

Zero config. Tailwind v3 + v4. CLI + ESLint + Oxlint.

```bash
npx twlinter@latest
```

[Watch the full-quality video (MP4)](https://github.com/tinyfroggy/twlint/blob/HEAD/assets/twlinter-demo.mp4)

> Repository: [`twlint`](https://github.com/tinyfroggy/twlint) · npm package:
> [`twlinter`](https://www.npmjs.com/package/twlinter) · CLI: `twlinter`

## Install with an agent skill

```bash
npx skills add tinyfroggy/twlint --skill install-twlinter
```

Then ask your coding agent to set up twlinter in the current repository. The
skill inspects the project, detects the Tailwind version, runs the scan, and
fixes the reported classes. See [For coding agents](#for-coding-agents) for the
prompt-only path.
