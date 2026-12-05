---
repo: "galtzo-floss/gitmoji-regex"
name: "gitmoji-regex"
description: "🔥 A regular expression matching Gitmoji (a subset of Unicode Emoji) symbols"
readmeQualityOk: true
url: "https://github.com/galtzo-floss/gitmoji-regex"
homepage: "https://gitmoji.dev/related-tools"
language: "Ruby"
languages: ["Ruby"]
languagePcts: [83]
topics: ["gitmoji", "regex-pattern"]
stars: 12
forks: 2
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2022-03-28T12:54:18Z"
lastCommitAt: "2026-12-05T19:04:12Z"
lastReleaseAt: "2026-07-29T00:09:21Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 99
undervaluedScore: 76
maintainers: ["pboling", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/879283eb4232b5f821eafdefcff84c0f708f9203208418a1eabaf686449ec767/galtzo-floss/gitmoji-regex"
fundingLinks: ["GITHUB:https://github.com/pboling", "BUY_ME_A_COFFEE:https://buymeacoffee.com/pboling", "KO_FI:https://ko-fi.com/pboling", "LIBERAPAY:https://liberapay.com/pboling", "OPEN_COLLECTIVE:https://opencollective.com/galtzo-floss", "THANKS_DEV:https://thanks.dev/u/gh/pboling"]
discussionCount: 0
---

# 😜 Gitmoji::Regex

`if ci_badges.map(&:color).detect { it != "green"}` ☝️ [let me know on Discord][✉️discord-invite] or [RubyForum][✉️ruby-forum], as I may have missed the notification.

`if ci_badges.map(&:color).all? { it == "green"}` 👇️ send money so I can do more of this. FLOSS maintenance is now my full-time job.

## 🌻 Synopsis <a href="https://discord.gg/3qme4XHNKN"><img alt="Galtzo FLOSS Logo by Aboling0, CC BY-SA 4.0" src="https://logos.galtzo.com/assets/images/galtzo-floss/avatar-128px.svg" width="8%" align="right"/></a> <a href="https://ruby-toolbox.com"><img alt="ruby-lang Logo, Yukihiro Matsumoto, Ruby Visual Identity Team, CC BY-SA 2.5" src="https://logos.galtzo.com/assets/images/ruby-lang/avatar-128px.svg" width="8%" align="right"/></a>

This gem provides a regex that allows Ruby code to test a string for a [Gitmoji](https://github.com/carloscuesta/gitmoji) character.  Gitmoji is a [subset](https://raw.githubusercontent.com/carloscuesta/gitmoji/master/src/data/gitmojis.json) of the Unicode Emoji character set.  This gem is _not_ a fork of, but was **inspired** by, the wonderful [emoji_regex](https://github.com/ticky/ruby-emoji-regex) gem.
