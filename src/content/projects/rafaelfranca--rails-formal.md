---
repo: "rafaelfranca/rails-formal"
name: "rails-formal"
description: "Formal models of concurrent designs in Ruby on Rails, checked with TLA+"
readmeQualityOk: true
url: "https://github.com/rafaelfranca/rails-formal"
language: "TLA"
languages: ["TLA", "Ruby"]
languagePcts: [52, 41]
stars: 51
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-12-07T19:45:21Z"
lastCommitAt: "2026-12-14T09:53:08Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 31
maintainers: ["rafaelfranca", "palkan"]
openGraphImageUrl: "https://opengraph.githubassets.com/c59e62015d4e38ccb90adfcbc2c07778c9a92bbd9ba6e6f112a22c421651c334/rafaelfranca/rails-formal"
---

# rails-formal

Formal models of concurrent designs in [Ruby on Rails](https://github.com/rails/rails), checked with the [TLA+](https://lamport.azurewebsites.net/tla/tla.html) model checker TLC.

This is an experiment. A model describes a design, not the Ruby code: a passing model says nothing about Rails unless the model matches the code, so every model here lists the Ruby methods its actions stand for, and findings are confirmed with a Ruby test before they count.

## Running

`tlc` is expected to be on `PATH`. With Nix:

```sh
nix shell nixpkgs#tlaplus -c bin/check
```

To use another TLC-compatible command or provide a path to your custom `tlc` build, set `TLC_BIN`. For example, to use [manyan](https://github.com/soasme/manyan):

```sh
TLC_BIN=manyan bin/check
```

`bin/check` runs every configuration and compares the outcome (pass, or the property that is violated) with the expected one. It takes about twenty-two minutes on 12 cores, most of them the temporal properties of the `*_checkout_ends` configurations. `bin/trace <dir> <module> <config>` prints the trace of one configuration, each state as its difference from the one before.
