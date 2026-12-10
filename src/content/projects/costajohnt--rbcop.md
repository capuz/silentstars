---
repo: "costajohnt/rbcop"
name: "rbcop"
description: "RuboCop rewritten in Rust: identical output, about 14x faster in CI"
readmeQualityOk: true
url: "https://github.com/costajohnt/rbcop"
homepage: "https://jcosta.tech/writing/era-of-rust-rewrites/"
language: "Rust"
languages: ["Rust"]
languagePcts: [93]
topics: ["linter", "prism", "rubocop", "ruby", "rust", "static-analysis"]
stars: 14
forks: 1
openIssues: 7
closedIssues: 486
watchers: 0
contributors: 2
recentReleases: 7
createdAt: "2026-10-10T14:51:04Z"
lastCommitAt: "2026-12-10T15:51:16Z"
lastReleaseAt: "2026-11-22T15:57:27Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 59
maintainers: ["costajohnt", "dependabot[bot]", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/08208a63b812d4f434cd339501324d679d9a3b54101778ce7d926b395d33c97f/costajohnt/rbcop"
---

# rbcop

Drop-in replacement for RuboCop 1.92.2. Same config, same command line, same output, [2.4x to 25x faster](#speed) than `rubocop --parallel` in CI (20x to 25x when rbcop implements every enabled cop).

`gem "rbcop", require: false`, then `bundle exec rbcop`.

A reimplementation of [RuboCop](https://github.com/rubocop/rubocop) 1.92.2 in Rust, built on [Prism](https://github.com/ruby/prism) (`ruby-prism` crate).

The target is byte-identical output: same offenses, ranges, messages, `[Correctable]` flags, autocorrections, formatter output and exit status as RuboCop 1.92.2 for the same files and configuration. All 613 cops in RuboCop's `config/default.yml` are implemented. rubocop-performance, rubocop-rails, rubocop-minitest, rubocop-rspec, rubocop-rspec_rails, rubocop-factory_bot, rubocop-capybara, rubocop-thread_safety, rubocop-sorbet, rubocop-packaging, rubocop-rake and rubocop-graphql run natively ([docs/plugins.md](https://github.com/costajohnt/rbcop/blob/HEAD/docs/plugins.md)).
