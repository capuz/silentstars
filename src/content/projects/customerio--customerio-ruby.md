---
repo: "customerio/customerio-ruby"
name: "customerio-ruby"
description: "A ruby client for the Customer.io event API."
readmeQualityOk: true
url: "https://github.com/customerio/customerio-ruby"
homepage: "https://customer.io/docs/api/"
language: "Ruby"
languages: ["Ruby"]
languagePcts: [100]
topics: ["ruby", "customerio"]
stars: 69
forks: 77
openIssues: 0
closedIssues: 39
watchers: 31
contributors: 40
recentReleases: 0
createdAt: "2012-05-22T15:31:35Z"
lastCommitAt: "2026-12-10T18:43:16Z"
lastReleaseAt: "2023-12-08T21:04:56Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 90
undervaluedScore: 59
maintainers: ["talon-github-manager[bot]", "github-actions[bot]", "sydneycollins-cio"]
openGraphImageUrl: "https://opengraph.githubassets.com/d078754766d42afdf28f4b730117d79772f71ea5396385023532b5279d3a2fee/customerio/customerio-ruby"
---

# Customer.io Ruby

A ruby client for the [Customer.io Journeys Track API](https://customer.io/docs/api/track/).

Supported Ruby versions are the actively maintained Ruby lines, starting at Ruby 3.3.

## Installation

Add this line to your application's Gemfile:

    gem 'customerio'

And then execute:

    $ bundle

Or install it yourself:

    $ gem install customerio

## Usage

### Before we get started: API client vs. JavaScript snippet

It's helpful to know that everything below can also be accomplished
through the [Customer.io JavaScript client](https://docs.customer.io/integrations/data-in/connections/javascript/js-source/).

In many cases, using the JavaScript snippet will be easier to integrate with
your app, but there are several reasons why using the API client is useful:
