---
repo: "Rails-Designer/rails_vault"
name: "rails_vault"
description: "Simple and easy to add settings, preferences and so on to any ActiveRecord model"
readmeQualityOk: true
url: "https://github.com/Rails-Designer/rails_vault"
homepage: "https://railsdesigner.com/open-source/rails-vault/"
language: "Ruby"
languages: ["Ruby"]
languagePcts: [94]
topics: ["gem", "rails", "ruby", "ruby-on-rails", "settings"]
stars: 25
forks: 1
openIssues: 1
closedIssues: 10
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2024-11-27T20:17:38Z"
lastCommitAt: "2026-12-14T09:39:49Z"
lastReleaseAt: "2026-06-12T10:57:49Z"
status: "thriving"
tags: ["needs_contributors"]
healthScore: 97
undervaluedScore: 36
maintainers: ["eelcoj"]
openGraphImageUrl: "https://opengraph.githubassets.com/a7adf7c577a5e1794bb96372703c5135ecea1b5506919583bc35318cff2cd341/Rails-Designer/rails_vault"
---

# rails_vault

Simple and easy to add settings, preferences and so on to any model. 

**Sponsored By [Rails Designer](https://railsdesigner.com/)**

## Installation

```bash
bundle add rails_vault
rails generate rails_vault:install
rails db:migrate
```

## Usage

Generate a vault:
```bash
rails generate vault MODEL::VAULT_NAME [field:type field:type]
```

Use a built-in template:
```bash
rails generate vault User::Preferences --template=preferences
```

Available templates:

| Template | Description |
|----------|-------------|
| `preferences` | Timezone, locale, date/time format, UI density, hotkeys |
| `notification_settings` | Email/push/SMS toggles, frequency, quiet hours |
| `feature_flags` | Boolean flags for A/B testing and beta features |
| `email_sequence` | State tracking for drip/welcome email sequences |

Example (manual fields):
```bash
rails generate vault User::Preferences \
  time_zone:string \
  datetime_format:string \
  hotkeys_disabled:boolean
```

This will:
1. Create a vault class at **app/models/users/preferences.rb**
2. Add `vault :preferences` to your User model
