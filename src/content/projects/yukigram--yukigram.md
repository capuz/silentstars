---
repo: "yukigram/yukigram"
name: "yukigram"
description: "unofficial patch-based Telegram Desktop fork"
readmeQualityOk: true
url: "https://github.com/yukigram/yukigram"
homepage: "https://t.me/yukigram"
language: "Nix"
languages: ["Nix"]
languagePcts: [64]
stars: 53
forks: 8
openIssues: 2
closedIssues: 5
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2026-04-09T17:00:24Z"
lastCommitAt: "2026-12-07T13:54:14Z"
lastReleaseAt: "2026-05-29T15:33:53Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 93
undervaluedScore: 42
maintainers: ["sylfn", "zoh-li"]
openGraphImageUrl: "https://opengraph.githubassets.com/9c128d64250009c74edef655eba81cfeda40c6117a4ce60625871348d846d0dd/yukigram/yukigram"
---

# Yukigram: patch-based [Telegram Desktop][tdesktop] fork

[tdesktop]: https://github.com/telegramdesktop/tdesktop

Minus the bullshit, plus the features.

- [Full feature/bug list]
- [Contributing notes]
- [LLM usage policy (tldr: NO.)][LLM usage policy]
- [Past versions and migration guides]
- [Telegram channel]

[Full feature/bug list]: ./FEATURES.md
[Contributing notes]: ./CONTRIBUTING.md
[LLM usage policy]: ./CONTRIBUTING.md#fuck-off-with-your-llms
[Past versions and migration guides]: ./ARCHEOLOGY.md
[Telegram channel]: https://telegram.me/yukigram

## Patches?

Most clients (all of them?) are _forks_,
and most forks don't bother rebasing their changes over and over,
and instead opt for introducing merge commits
to be on par with upstream changes.
This makes history and changes harder to track and audit.
Patch-based approach is, in a way,
a rebase-workflow but without commits,
and with [range-diff] included,
allowing to more precisely track how patches evolve over time
and understand code easier.

Please inspect these patches yourselves to make sure that you really trust the code.

Some more information can be found in [Contributing notes].
