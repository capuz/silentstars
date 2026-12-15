---
repo: "yshmarov/active_storage_authorization"
name: "active_storage_authorization"
description: "Default-deny file serving for Active Storage: records opt in to who may download their files"
readmeQualityOk: true
url: "https://github.com/yshmarov/active_storage_authorization"
homepage: "https://rubygems.org/gems/active_storage_authorization"
language: "Ruby"
languages: ["Ruby"]
languagePcts: [100]
stars: 10
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 3
createdAt: "2026-11-14T23:31:56Z"
lastCommitAt: "2026-12-15T23:42:16Z"
lastReleaseAt: "2026-12-15T23:43:49Z"
status: "thriving"
tags: []
healthScore: 79
undervaluedScore: 22
maintainers: ["yshmarov"]
openGraphImageUrl: "https://opengraph.githubassets.com/a6132dcdaa2005a72d1d0b0d4bfc4105f361d2de4b50f8f218e056ae4520e4a9/yshmarov/active_storage_authorization"
---

# active_storage_authorization

Default-deny file serving for Active Storage.

Out of the box, Rails serves any Active Storage file to anyone who has its URL, and URLs leak: browser history, shared links, emails, logs. This gem flips the default. A file is served only when a record it is attached to says so:

```ruby
class Invoice < ApplicationRecord
  has_one_attached :pdf

  def active_storage_accessible_to?(user, session:)
    user.present? && organization.members.include?(user)
  end
end

class User < ApplicationRecord
  has_one_attached :avatar

  def active_storage_publicly_accessible? = true
end
```

A blob is served when **any** record it's attached to returns true from `active_storage_publicly_accessible?`, or from `active_storage_accessible_to?(current_user, session:)`. Otherwise the response is `403`.

What else it does:
