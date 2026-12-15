---
repo: "yshmarov/i18n_proofreading"
name: "i18n_proofreading"
description: "🌍 In-context i18n proofreading for Rails: click any translated string in your running app and suggest a better wording. Zero UI dependencies, no build step."
readmeQualityOk: true
url: "https://github.com/yshmarov/i18n_proofreading"
homepage: "https://rubygems.org/gems/i18n_proofreading"
language: "Ruby"
languages: ["Ruby"]
languagePcts: [74]
topics: ["i18n", "internationalization", "localization", "rails", "rails-engine", "ruby", "ruby-gem", "translations"]
stars: 17
forks: 0
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-07-20T16:25:56Z"
lastCommitAt: "2026-12-15T23:42:21Z"
lastReleaseAt: "2026-07-25T08:02:32Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 93
undervaluedScore: 26
maintainers: ["yshmarov"]
openGraphImageUrl: "https://opengraph.githubassets.com/7340f29c1c87942c77a60ec78329bad860b2fd12b4b9d44afe50821d0bcf8120/yshmarov/i18n_proofreading"
---

# i18n_proofreading

**In-context translation proofreading for Rails.** Your reviewer clicks any
string in the running app and suggests a better wording. You get the i18n key,
the old text, and the proposal — without anyone opening a YAML file.

## Install

```ruby
# Gemfile
gem "i18n_proofreading"
```

```bash
bundle install
bin/rails generate i18n_proofreading:install
bin/rails db:migrate
```

Optional demo data:

```bash
bin/rails i18n_proofreading:seed_demo
```

It creates three idempotent sample suggestions across pending, applied, and
rejected states. Running the task again refreshes those records instead of
duplicating them.

Boot the app in development and look for the **"Improve translation"** pill in the
bottom-left. Click it, then click any text. `Esc` exits.

No layout change needed — the widget injects itself into HTML responses.

> **Important**
>
> Development and staging only by design. `enabled_environments` defaults to
> `%w[development staging]`, and the review dashboard defaults to development
> only. This is not a production tool.

Ruby 3.2–4.0 · Rails 7.1–8.1 · CSRF token comes from `csrf_meta_tags`, already
in a standard Rails layout.
