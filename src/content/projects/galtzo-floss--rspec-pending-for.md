---
repo: "galtzo-floss/rspec-pending_for"
name: "rspec-pending_for"
description: "⏳️Mark specs pending or skipped for specific Ruby engine (e.g. MRI or JRuby) / version combinations | ranges"
readmeQualityOk: true
url: "https://github.com/galtzo-floss/rspec-pending_for"
homepage: "http://railsbling.com/tags/rspec-pending_for"
language: "Ruby"
languages: ["Ruby"]
languagePcts: [88]
topics: ["rspec", "spec-pending", "ruby", "rubygem", "test-automation"]
stars: 13
forks: 2
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 6
recentReleases: 0
createdAt: "2015-10-22T03:28:35Z"
lastCommitAt: "2026-12-05T19:04:01Z"
lastReleaseAt: "2026-08-14T03:05:32Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "funded"]
healthScore: 98
undervaluedScore: 75
maintainers: ["pboling", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/0b6f6b2d16f2fdeb77241b18eac57f52b3c68c25d26aa63b08fa3f3aba18c792/galtzo-floss/rspec-pending_for"
fundingLinks: ["GITHUB:https://github.com/pboling", "BUY_ME_A_COFFEE:https://buymeacoffee.com/pboling", "KO_FI:https://ko-fi.com/pboling", "LIBERAPAY:https://liberapay.com/pboling", "OPEN_COLLECTIVE:https://opencollective.com/galtzo-floss", "THANKS_DEV:https://thanks.dev/u/gh/pboling"]
discussionCount: 0
---

# ⏳️ Rspec::PendingFor

`if ci_badges.map(&:color).detect { it != "green"}` ☝️ [let me know on Discord][✉️discord-invite] or [RubyForum][✉️ruby-forum], as I may have missed the notification.

`if ci_badges.map(&:color).all? { it == "green"}` 👇️ send money so I can do more of this. FLOSS maintenance is now my full-time job.

## 🌻 Synopsis <a href="https://discord.gg/3qme4XHNKN"><img alt="Galtzo FLOSS Logo by Aboling0, CC BY-SA 4.0" src="https://logos.galtzo.com/assets/images/galtzo-floss/avatar-128px.svg" width="8%" align="right"/></a> <a href="https://ruby-toolbox.com"><img alt="ruby-lang Logo, Yukihiro Matsumoto, Ruby Visual Identity Team, CC BY-SA 2.5" src="https://logos.galtzo.com/assets/images/ruby-lang/avatar-128px.svg" width="8%" align="right"/></a>

You can do this:

```ruby
it("blah is blah") do
  pending_for(:engine => "rbx")
  pending_for(:engine => "truffleruby")
  pending_for(:engine => "ruby", :versions => "2.1.5")
  pending_for(:engine => "jruby", :versions => "2.2.2", :reason => "due to a bug in Ruby")
  pending_for(:engine => "ruby", :versions => "2.0.0", :reason => "because I don't have the time")
  expect("blah").to(eq("blah"))
end
```
