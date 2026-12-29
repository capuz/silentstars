---
repo: "stevepolitodesign/skills"
name: "skills"
description: "A simple set of skills optimized for general-purpose software development across tech stacks."
readmeQualityOk: true
url: "https://github.com/stevepolitodesign/skills"
homepage: "https://thoughtbot.com/blog/a-pragmatic-guide-to-ai-assisted-development"
language: "Shell"
languages: ["Shell"]
languagePcts: [100]
topics: ["agent-skills", "claude-code-skills", "claude-skills", "skills"]
stars: 13
forks: 1
openIssues: 1
closedIssues: 15
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-08-15T14:02:53Z"
lastCommitAt: "2026-12-29T17:48:47Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 94
undervaluedScore: 43
maintainers: ["stevepolitodesign"]
openGraphImageUrl: "https://opengraph.githubassets.com/a45f629ee47bc5c2c5175d68eb29c73f5f53089a1f28a1d88988ba5104cbb4d9/stevepolitodesign/skills"
discussionCount: 13
---

# Steve Polito's Agent Skills

A small set of skills for handing work to Claude and trusting the PR that comes back. Most are short prompts I'd otherwise type over and over. For everything else, I use the [built-in commands][1].

Most are based on [Rethinking Claude Code best practices][17] and [Best practices for Claude Code][18]. The PR format comes from [Hide your slop PR descriptions][16].

## Installation

### Claude Code

In a session:

```
/plugin install stevepolitodesign-skills --marketplace stevepolitodesign/skills
```

Or from your shell:

```bash
claude plugin install stevepolitodesign-skills --marketplace stevepolitodesign/skills
```

Either one also makes the skills available in the desktop app's local sessions. To get the latest version later:

```bash
claude plugin update stevepolitodesign-skills@stevepolitodesign
```

For cloud sessions, add `stevepolitodesign/skills` as a marketplace in your [claude.ai account][23] and turn the plugin on there. They can't see plugins installed on your machine.

If another skill has the same name, use the full one, like `/stevepolitodesign-skills:brainstorm`.
