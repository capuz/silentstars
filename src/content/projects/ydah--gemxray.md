---
repo: "ydah/gemxray"
name: "gemxray"
description: "A cli that highlights gems you can likely remove from a Ruby project's Gemfile."
readmeQualityOk: true
url: "https://github.com/ydah/gemxray"
language: "Ruby"
languages: ["Ruby"]
languagePcts: [100]
topics: ["cli", "cli-tool", "ruby", "rubygems"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 6
createdAt: "2026-03-23T13:08:27Z"
lastCommitAt: "2026-12-27T10:39:22Z"
lastReleaseAt: "2026-12-24T13:22:46Z"
status: "thriving"
tags: ["solo_builder", "funded", "release_machine"]
healthScore: 70
undervaluedScore: 65
maintainers: ["ydah"]
openGraphImageUrl: "https://opengraph.githubassets.com/39844bd91c56565f155873b59d03222144ae4804eef6e33f3470a8b2d64ce66e/ydah/gemxray"
fundingLinks: ["GITHUB:https://github.com/ydah"]
---

gemxray

A CLI that highlights gems you can likely remove from a Ruby project's `Gemfile`, checks license compliance, detects archived, unmaintained, or deprecated dependencies, and reports vulnerable gems.

GemXray combines nine analyzers to find issues in your Gemfile and lockfile:

| Analyzer | What it detects | Default |
| --- | --- | --- |
| `unused` | No `require`, constant, executable, config file mention, gemspec dependency, or Rails autoload signal was found. | On |
| `redundant` | Another top-level gem installed in the same groups already brings the gem in through `Gemfile.lock`. | On |
| `version` | The gem is a default gem or a part of your Ruby version, or your Rails version already provides its features. With `--ruby` or `--rails`, also locked gems that do not allow that version. | On |
| `missing` | Code requires a gem that your Ruby version only bundles, such as `csv` since Ruby 3.4, but `Gemfile.lock` does not contain it. Or the application uses a gem that the Gemfile only has for development or tests. | On |
| `license` | Gem license is not in the configured allowed list or is unknown. | On |
