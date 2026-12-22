---
repo: "mailtrap/mailtrap-ruby"
name: "mailtrap-ruby"
description: "The official mailtrap.io Ruby client"
readmeQualityOk: true
url: "https://github.com/mailtrap/mailtrap-ruby"
homepage: "https://mailtrap.io"
language: "Ruby"
languages: ["Ruby"]
languagePcts: [100]
topics: ["actionmailer", "email", "mail", "mailtrap-io", "rails", "ruby"]
stars: 28
forks: 9
openIssues: 0
closedIssues: 17
watchers: 10
contributors: 19
recentReleases: 3
createdAt: "2022-06-13T16:03:34Z"
lastCommitAt: "2026-12-22T20:15:32Z"
lastReleaseAt: "2026-10-30T06:38:50Z"
status: "thriving"
tags: []
healthScore: 97
undervaluedScore: 69
maintainers: ["Rabsztok", "izikaj", "oshchyhol"]
openGraphImageUrl: "https://opengraph.githubassets.com/28da0ff5b373f4b39668824dc5ee8445358088e5a291d8ac55345f1854fff7a2/mailtrap/mailtrap-ruby"
---

# Mailtrap Ruby client - Official

This client uses API v2, for v1 refer to [this documentation](https://mailtrap.docs.apiary.io/)

## Prerequisites

To get the most out of this official Mailtrap.io Ruby SDK:

- [Create a Mailtrap account](https://mailtrap.io/signup)

- [Verify your domain](https://mailtrap.io/sending/domains)

## Installation

Add this line to your application's Gemfile:

```ruby
gem 'mailtrap'
```

And then execute:

    $ bundle install

Or install it yourself as:

    $ gem install mailtrap

## Usage

### Ruby on Rails

```ruby
# place this code in config/environments/production.rb:
config.action_mailer.delivery_method = :mailtrap

# then set the MAILTRAP_API_KEY environment variable
# using your hosting solution.
```
