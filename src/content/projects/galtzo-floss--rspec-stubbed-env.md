---
repo: "galtzo-floss/rspec-stubbed_env"
name: "rspec-stubbed_env"
description: "🫥 Unobtrusively stub/hide ENV keys and values during testing"
readmeQualityOk: true
url: "https://github.com/galtzo-floss/rspec-stubbed_env"
homepage: "https://rspec-stubbed-env.galtzo.com/"
language: "Ruby"
languages: ["Ruby"]
languagePcts: [86]
topics: ["env", "environment-variables", "rspec", "stubbing", "stubs"]
stars: 17
forks: 2
openIssues: 2
closedIssues: 6
watchers: 1
contributors: 6
recentReleases: 0
createdAt: "2018-10-06T10:49:52Z"
lastCommitAt: "2026-12-05T19:04:06Z"
lastReleaseAt: "2026-07-29T05:39:26Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "legacy_hero", "funded"]
healthScore: 94
undervaluedScore: 67
maintainers: ["pboling", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/151830495/d96905c1-7c8c-4f43-bd09-d43b4f89127f"
fundingLinks: ["GITHUB:https://github.com/pboling", "BUY_ME_A_COFFEE:https://buymeacoffee.com/pboling", "KO_FI:https://ko-fi.com/pboling", "LIBERAPAY:https://liberapay.com/pboling", "THANKS_DEV:https://thanks.dev/u/gh/pboling"]
discussionCount: 1
---

# 🫥 RSpec::StubbedEnv

`if ci_badges.map(&:color).detect { it != "green"}` ☝️ [let me know on Discord][✉️discord-invite] or [RubyForum][✉️ruby-forum], as I may have missed the notification.

`if ci_badges.map(&:color).all? { it == "green"}` 👇️ send money so I can do more of this. FLOSS maintenance is now my full-time job.

## 🌻 Synopsis <a href="https://discord.gg/3qme4XHNKN"><img alt="Galtzo FLOSS Logo by Aboling0, CC BY-SA 4.0" src="https://logos.galtzo.com/assets/images/galtzo-floss/avatar-128px.svg" width="8%" align="right"/></a> <a href="https://ruby-toolbox.com"><img alt="ruby-lang Logo, Yukihiro Matsumoto, Ruby Visual Identity Team, CC BY-SA 2.5" src="https://logos.galtzo.com/assets/images/ruby-lang/avatar-128px.svg" width="8%" align="right"/></a>

An `ENV` stubbing / hiding library for sophisticated RSpec test suites.

* ENV stubbing and hiding via shared contexts for more powerful tests
  * ENV hiding via `hide_env("FOO")` was added in v1.0.2
* No need to add `dotenv` just for the spec suite
