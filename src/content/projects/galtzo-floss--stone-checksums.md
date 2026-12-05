---
repo: "galtzo-floss/stone_checksums"
name: "stone_checksums"
description: "🗿 Generate SHA-256 and SHA-512 checksums of a RubyGem"
readmeQualityOk: true
url: "https://github.com/galtzo-floss/stone_checksums"
language: "Ruby"
languages: ["Ruby"]
languagePcts: [89]
topics: ["rubygems", "security-tools", "software-release"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 4
recentReleases: 2
createdAt: "2025-01-23T02:41:54Z"
lastCommitAt: "2026-12-05T19:03:57Z"
lastReleaseAt: "2026-11-08T17:18:15Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 99
undervaluedScore: 81
maintainers: ["pboling", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/a10d011a1335fb9e19c97a42d6b67de70382d59a8e5f7b4c4b275ed9ab15e450/galtzo-floss/stone_checksums"
fundingLinks: ["GITHUB:https://github.com/pboling", "BUY_ME_A_COFFEE:https://buymeacoffee.com/pboling", "KO_FI:https://ko-fi.com/pboling", "LIBERAPAY:https://liberapay.com/pboling", "OPEN_COLLECTIVE:https://opencollective.com/galtzo-floss", "THANKS_DEV:https://thanks.dev/u/gh/pboling"]
discussionCount: 0
---

# 🗿 StoneChecksums

`if ci_badges.map(&:color).detect { it != "green"}` ☝️ [let me know on Discord][✉️discord-invite] or [RubyForum][✉️ruby-forum], as I may have missed the notification.

`if ci_badges.map(&:color).all? { it == "green"}` 👇️ send money so I can do more of this. FLOSS maintenance is now my full-time job.

## 🌻 Synopsis <a href="https://discord.gg/3qme4XHNKN"><img alt="Galtzo FLOSS Logo by Aboling0, CC BY-SA 4.0" src="https://logos.galtzo.com/assets/images/galtzo-floss/avatar-128px.svg" width="8%" align="right"/></a> <a href="https://ruby-toolbox.com"><img alt="ruby-lang Logo, Yukihiro Matsumoto, Ruby Visual Identity Team, CC BY-SA 2.5" src="https://logos.galtzo.com/assets/images/ruby-lang/avatar-128px.svg" width="8%" align="right"/></a>

Generate SHA-256 and SHA-512 checksums of a rubygem library,
and commit them to your repository with a `chore(checksums): 🔒️ ...` subject.
The SHA-256 will match the shown for each gem published to RubyGems.org.

```console
# as a rake task:
bundle exec rake build:generate_checksums
# as a binstub:
bin/generate_checksums
```

## ✨ Installation

Install the gem and add to the application's Gemfile by executing:
