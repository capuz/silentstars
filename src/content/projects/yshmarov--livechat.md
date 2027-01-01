---
repo: "yshmarov/livechat"
name: "livechat"
description: "Open-source live chat for Rails: drop-in support widget + team inbox, in your own database. Alternative to Crisp, Intercom, Chatwoot — inside your Rails app, not another service."
readmeQualityOk: true
url: "https://github.com/yshmarov/livechat"
homepage: "https://rubygems.org/gems/livechat"
language: "Ruby"
languages: ["Ruby", "JavaScript"]
languagePcts: [69, 24]
topics: ["chatwoot-alternative", "crisp-alternative", "customer-support", "intercom-alternative", "live-chat", "livechat", "rails", "rails-engine", "ruby", "self-hosted"]
stars: 73
forks: 4
openIssues: 7
closedIssues: 8
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-07-25T00:00:28Z"
lastCommitAt: "2027-01-01T11:39:53Z"
lastReleaseAt: "2027-01-01T11:41:20Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 85
undervaluedScore: 36
maintainers: ["yshmarov", "sethhorsley"]
openGraphImageUrl: "https://opengraph.githubassets.com/70cb2421661aceb4382ea70aa35665d4bcbadec655f3e882194d40557c74d46d/yshmarov/livechat"
---

# livechat

**In-app support messaging for Rails.** Add a chat button so users can ask for
help from the page where they got stuck. Your team answers from a mounted inbox.
No SaaS account, no third-party script, no separate app, no customer data leaving
your database.

Use it when email is too detached, Intercom is too much, and Chatwoot is another
app you do not want to deploy.

## Install

```ruby
# Gemfile
gem "livechat"
```

```bash
bundle install
bin/rails generate livechat:install
bin/rails db:migrate
```

```erb
<%# app/views/layouts/application.html.erb %>
<%= livechat_tag %>
```

That's it. Visit any page, click the bubble, say hi. Answer yourself at
`/livechat`.

Optional demo data:

```bash
bin/rails livechat:seed_demo
```

It creates two idempotent sample conversations: one open thread with an unread
visitor reply, and one resolved thread. Running the task again refreshes those
demo messages instead of duplicating conversations.

> **Important**
>
> The inbox defaults to **development only**. Set `authorize_agent` before you
> deploy — see [Configure](#configure).

Ruby >= 3.2 · Rails >= 7.1, < 9 · Active Storage only if you want file attachments.
