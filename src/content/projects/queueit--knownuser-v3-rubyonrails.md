---
repo: "queueit/KnownUser.V3.RubyOnRails"
name: "KnownUser.V3.RubyOnRails"
description: "Known User Implementation (v.3.x) for Ruby (On Rails)"
readmeQualityOk: true
url: "https://github.com/queueit/KnownUser.V3.RubyOnRails"
language: "Ruby"
languages: ["Ruby"]
languagePcts: [100]
stars: 10
forks: 4
openIssues: 0
closedIssues: 0
watchers: 11
contributors: 9
recentReleases: 0
createdAt: "2017-06-30T11:29:13Z"
lastCommitAt: "2026-12-10T18:47:57Z"
lastReleaseAt: "2020-06-12T08:26:54Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "community_watch"]
healthScore: 88
undervaluedScore: 40
maintainers: ["csmichaelkamal"]
openGraphImageUrl: "https://opengraph.githubassets.com/e3bda081d57475fb16d0b706c622ae694421f842e8ace83e880a4179ba0b9f6f/queueit/KnownUser.V3.RubyOnRails"
---

# KnownUser.V3.RubyOnRails
Before getting started please read the [documentation](https://github.com/queueit/Documentation/tree/main/serverside-connectors) to get acquainted with server-side connectors.

This connector supports Ruby v.3.0+ and Rails v.6.1+ (the first Rails version that supports Ruby 3.0). The gem itself has no Rails dependency: `RailsHttpContext` reads from the Rails request you pass in.

## Installation
Queue-it KnownUser V3 is distributed as a gem, which is how it should be used in your app.

Include the gem in your Gemfile:

```ruby
gem "queueit_knownuserv3"
```

You can find the latest released version [here](https://github.com/queueit/KnownUser.V3.RubyOnRails/releases/latest) and distributed 
gem [here](https://rubygems.org/gems/queueit_knownuserv3).

## Upgrading from 3.7.1
Version 3.8.0 changes how the HTTP context is passed to the connector. Code written for 3.7.1 or 3.6.x does not work unchanged.
