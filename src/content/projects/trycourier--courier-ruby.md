---
repo: "trycourier/courier-ruby"
name: "courier-ruby"
description: "A Ruby Gem for communicating with the Courier REST API."
readmeQualityOk: true
url: "https://github.com/trycourier/courier-ruby"
homepage: "https://rubygems.org/gems/trycourier"
language: "Ruby"
languages: ["Ruby"]
languagePcts: [100]
stars: 17
forks: 3
openIssues: 0
closedIssues: 3
watchers: 15
contributors: 6
recentReleases: 0
createdAt: "2020-03-03T22:53:40Z"
lastCommitAt: "2026-12-08T18:01:18Z"
lastReleaseAt: "2025-10-10T21:32:14Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 97
undervaluedScore: 64
maintainers: ["mikemilla", "Gabrielgvl", "thomasschiavone"]
openGraphImageUrl: "https://opengraph.githubassets.com/cbf64a04006139f504f6e802622372c5dc0f71a2e8216040a09a9b6032cfa6ad/trycourier/courier-ruby"
---

# Courier Ruby SDK

The Courier Ruby SDK provides typed access to the Courier REST API from Ruby applications. Use it to send notifications, manage user profiles, check message status, issue JWT tokens for client-side SDKs, and more.

## Installation

Add the gem to your `Gemfile`:

```ruby
gem "trycourier", "~> 7.5.1"
```

Then run `bundle install`. Requires Ruby 3.2+.

## Quick Start

```ruby
require "bundler/setup"
require "courier"

courier = Courier::Client.new(
  api_key: ENV["COURIER_API_KEY"] # the default, can be omitted
)

response = courier.send_.message(
  message: {to: {user_id: "your_user_id"}, template: "your_template_id", data: {foo: "bar"}}
)

puts(response.requestId)
```

The client reads `COURIER_API_KEY` from your environment automatically.

Note the trailing underscore on `send_` — `send` is reserved in Ruby.

## Documentation

Full documentation: **[courier.com/docs/sdk-libraries/ruby](https://www.courier.com/docs/sdk-libraries/ruby/)**

- [Quickstart](https://www.courier.com/docs/getting-started/quickstart/)
- [Send API](https://www.courier.com/docs/platform/sending/send-message/)
- [API Reference](https://www.courier.com/docs/reference/get-started/)
