---
repo: "brownboxdev/veri-authentication"
name: "veri-authentication"
description: "Minimal authentication library for Ruby on Rails"
readmeQualityOk: true
url: "https://github.com/brownboxdev/veri-authentication"
language: "Ruby"
languages: ["Ruby"]
languagePcts: [99]
topics: ["authentication", "gem", "multitenancy", "rails", "ruby", "security", "session-management", "impersonation", "ruby-on-rails"]
stars: 36
forks: 0
openIssues: 2
closedIssues: 9
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2025-05-20T22:19:59Z"
lastCommitAt: "2026-12-02T09:25:24Z"
lastReleaseAt: "2025-10-22T16:52:16Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 96
undervaluedScore: 55
maintainers: ["enjaku4"]
openGraphImageUrl: "https://opengraph.githubassets.com/36f750e22b7d3e4cc193e997179a23510fba7a1d00fd14c474797b9533b2c927/brownboxdev/veri-authentication"
discussionCount: 2
---

# Veri: Minimal Authentication for Rails

Veri is a cookie-based authentication library for Ruby on Rails. It provides only essential building blocks for secure user authentication without cluttering your app with generated controllers, views, and mailers. This makes it ideal for building custom authentication flows.

Veri supports multi-tenancy, granular session management, multiple password hashing algorithms, and provides a user impersonation feature for administration purposes.

**Example of Usage:**

Consider a multi-tenant SaaS application where users need to manage their active sessions across devices and browsers, terminating specific sessions remotely when needed. Administrators require similar capabilities in their admin panel, with additional powers to suspend accounts and temporarily assume user identities for troubleshooting. You can build all this easily with Veri.
