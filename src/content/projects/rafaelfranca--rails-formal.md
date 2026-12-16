---
repo: "rafaelfranca/rails-formal"
name: "rails-formal"
description: "Formal models of concurrent designs in Ruby on Rails, checked with TLA+"
readmeQualityOk: true
url: "https://github.com/rafaelfranca/rails-formal"
language: "TLA"
languages: ["TLA", "Ruby"]
languagePcts: [54, 38]
stars: 85
forks: 2
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2026-12-07T19:45:21Z"
lastCommitAt: "2026-12-16T01:54:35Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 28
maintainers: ["rafaelfranca"]
openGraphImageUrl: "https://opengraph.githubassets.com/dc88b217c00cd8eb666ea7f1586a1ee8d89db93771012dc40c31d26f972d1052/rafaelfranca/rails-formal"
---

# rails-formal

Formal models of concurrent designs in [Ruby on Rails](https://github.com/rails/rails), checked with the [TLA+](https://lamport.azurewebsites.net/tla/tla.html) model checker TLC.

This is an experiment. A model describes a design, not the Ruby code, so a passing model says nothing about Rails unless the model matches the code. Two rules keep them together:

- every model lists the Ruby methods its actions stand for;
- a finding counts only once a Ruby test reproduces it on the real code.

[PROPOSAL.md](https://github.com/rafaelfranca/rails-formal/blob/HEAD/PROPOSAL.md) is the case for keeping such models next to Rails.

## Models

Each model is pinned to a rails/rails commit, and its directory has a README with the action map, the properties, every configuration, the findings and what the model leaves out.

Each of those READMEs has diagrams of the Ruby the model stands for: the threads and the locks, the main call flow, the trace of every finding, and the call flow before and after every fix. [Diagrams](#diagrams) says how to read and check them.
