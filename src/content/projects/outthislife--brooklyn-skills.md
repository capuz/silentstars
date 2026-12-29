---
repo: "OutThisLife/brooklyn-skills"
name: "brooklyn-skills"
description: "Skills that drive best-in-class engineering"
readmeQualityOk: true
url: "https://github.com/OutThisLife/brooklyn-skills"
language: "JavaScript"
languages: ["JavaScript", "Python"]
languagePcts: [55, 35]
stars: 220
forks: 8
openIssues: 0
closedIssues: 0
watchers: 3
contributors: 2
recentReleases: 0
createdAt: "2026-07-23T03:08:04Z"
lastCommitAt: "2026-12-29T05:31:30Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 16
maintainers: ["OutThisLife"]
openGraphImageUrl: "https://opengraph.githubassets.com/52f4022cf22e18550d133a5597a9c0c36de4230e364329fc53900dffb853b5d2/OutThisLife/brooklyn-skills"
---

# Brooklyn's skills

Portable `SKILL.md` packages for coding agents. There are no harness-specific
commands, hooks, adapters, or setup scripts.

## Use

Give your agent this repository:

```text
https://github.com/OutThisLife/brooklyn-skills
```

Then ask it to install one skill, a few named skills, or all of them in the
location its harness expects. For example:

```text
Install the pr-triage and pr-ready skills from this repository.
```

The agent should copy each requested `skills/<group>/<name>/` directory as a complete
unit so references and bundled resources remain intact.

The skills that write PR text, comments or posts finish with
[`humanizer`](https://github.com/blader/humanizer), which isn't copied here.
Install it alongside them:

```bash
npx skills add blader/humanizer
```

For debugging I use Matt Pocock's:

```bash
npx skills add mattpocock/skills --skill diagnosing-bugs
```

## Example prompts

Just name the skill in the sentence. The description in each `SKILL.md` is what
the agent matches against, so `/clean`, `clean`, and "clean it up" all land on
the same skill. The leading slash is only shorthand — nothing here depends on
your agent supporting slash commands.
