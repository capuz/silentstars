---
repo: "butttons/pi-kit"
name: "pi-kit"
description: "Personal pi coding agent extensions and skills"
readmeQualityOk: true
url: "https://github.com/butttons/pi-kit"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["coding-agent", "pi-coding-agent", "pi-package", "pi-skills", "pi-extensions", "pi-themes"]
stars: 36
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-02-18T18:10:28Z"
lastCommitAt: "2026-12-28T13:54:26Z"
lastReleaseAt: "2026-02-26T12:44:28Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 82
undervaluedScore: 22
maintainers: ["butttons"]
openGraphImageUrl: "https://opengraph.githubassets.com/af9a4e4594786239cc01af13d006adf8b81df20bf3ac8201dba89a99f94f062e/butttons/pi-kit"
---

# pi-kit

Personal [pi](https://pi.dev) extensions, skills, and themes.

Universal, harness-agnostic skills (git workflows, obi, playwright-cli, dora, exe-dev, ...) live in [agents.dotfiles](https://github.com/butttons/agents.dotfiles) and are loaded directly by every harness. pi-kit keeps only what is pi-specific.

## Install

Install everything:

```bash
pi install git:github.com/butttons/pi-kit
```

Cherry-pick specific resources by editing `~/.pi/agent/settings.json` (or `.pi/settings.json` for project-level):

```json
{
  "packages": [
    {
      "source": "git:github.com/butttons/pi-kit",
      "extensions": [
        "extensions/context-usage.ts",
        "extensions/plan-mode"
      ],
      "skills": ["skills/pi-costs"],
      "themes": []
    }
  ]
}
```

- Omit a key to load all of that type.
- Use `[]` to load none of that type.
- Use `!pattern` to exclude specific items.

After install, run `pi config` to enable/disable individual resources from the TUI.
