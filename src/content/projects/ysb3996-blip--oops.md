---
repo: "ysb3996-blip/oops"
name: "oops"
description: "Copy the last shell command and its output to the clipboard as a paste-ready block, or let Claude Code read it"
readmeQualityOk: true
url: "https://github.com/ysb3996-blip/oops"
homepage: "https://rubygems.org/gems/oops-cli"
language: "Ruby"
languages: ["Ruby"]
languagePcts: [92]
topics: ["bash", "cli", "clipboard", "developer-tools", "ruby", "shell", "terminal", "zsh", "fish", "homebrew"]
stars: 12
forks: 19
openIssues: 12
closedIssues: 48
watchers: 0
contributors: 19
recentReleases: 10
createdAt: "2026-10-28T12:46:58Z"
lastCommitAt: "2026-12-26T12:00:06Z"
lastReleaseAt: "2026-11-23T05:34:05Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 95
undervaluedScore: 72
maintainers: ["ysb3996-blip", "allcontributors[bot]", "jdotc1"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1437075568/e303d2df-eacc-4046-bf25-eb4c8a72a4a5"
discussionCount: 7
---

# oops

English | [日本語](https://github.com/ysb3996-blip/oops/blob/HEAD/README.ja.md)

Copy the last shell command and its output to the clipboard, ready to paste. Or ask Claude Code why it failed: it reads the same record itself.

![Demo: a test fails, oops copies the command and its output, a comment line and pbpaste show what is on the clipboard; then cat .env, oops, and the API key is shown as [secret]](docs/demo.gif)

````console
$ ruby test_user.rb --seed 7
Run options: --seed 7

# Running:

F

Finished in 0.000280s, 3571.4288 runs/s, 3571.4288 assertions/s.

  1) Failure:
UserTest#test_full_name [test_user.rb:10]:
Expected: "Taro Yamada"
  Actual: "Taro"

1 runs, 1 assertions, 1 failures, 0 errors, 0 skips
$ oops
copied: $ ruby test_user.rb --seed 7 (14 lines)
$ # what oops put on the clipboard:
$ pbpaste
```
$ ruby test_user.rb --seed 7
Run options: --seed 7

# Running:

F

Finished in 0.000280s, 3571.4288 runs/s, 3571.4288 assertions/s.

  1) Failure:
UserTest#test_full_name [test_user.rb:10]:
Expected: "Taro Yamada"
  Actual: "Taro"
