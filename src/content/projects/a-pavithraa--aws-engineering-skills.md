---
repo: "a-pavithraa/aws-engineering-skills"
name: "aws-engineering-skills"
description: "AWS skills for Claude Code and Codex. Create tested Terraform projects, enforce infrastructure standards, and discover operational failures in live AWS accounts."
readmeQualityOk: true
url: "https://github.com/a-pavithraa/aws-engineering-skills"
language: "Python"
languages: ["Python"]
languagePcts: [80]
topics: ["aws", "claude", "serverless", "skills", "terraform"]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-02-11T12:59:17Z"
lastCommitAt: "2026-12-18T09:58:02Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 88
undervaluedScore: 58
maintainers: ["a-pavithraa", "pavithra-aravamudhan"]
openGraphImageUrl: "https://opengraph.githubassets.com/f60695b4539f121fe4fd64db45ba86188b567434e17c8faaab50018d3eda69ce/a-pavithraa/aws-engineering-skills"
---

# AWS Engineering Skills

Use Claude Code and Codex to create AWS projects from tested Terraform templates, enforce infrastructure standards in CI, and find operational failures in live AWS accounts.

[Try the offline demo](#try-it-without-an-aws-account) · [Ask the agent](#serve-the-report-and-ask-the-agent) · [See the account review](#account-review-screenshots) · [See the Terraform harness](#aws-iac-team-harness) · [Browse all skills](#skills)

## Install

```bash
git clone https://github.com/a-pavithraa/aws-engineering-skills.git
cd aws-engineering-skills
python3 install.py            # Claude Code
python3 install.py --codex    # Codex
```

The script needs Python 3.10 or later. You can run it again safely. For Claude Code, it adds this marketplace, installs the plugin at user scope and turns on auto-update. For Codex, it copies the skill folders into `~/.codex/skills` and replaces only the folders that it copied before.

To install manually in Claude Code, run these commands. The marketplace keeps its original name, `aws-serverless-skill`, so existing installations can continue to receive updates.
