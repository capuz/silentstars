---
repo: "irasutoya-tools/irasutoya"
name: "irasutoya"
description: ":woman: Ruby library for いらすとや"
readmeQualityOk: true
url: "https://github.com/irasutoya-tools/irasutoya"
homepage: "https://rubygems.org/gems/irasutoya"
language: "HTML"
languages: ["HTML", "Ruby"]
languagePcts: [67, 33]
topics: ["irasutoya", "ruby", "gem", "library", "image", "scraping", "content", "ruby-library", "funny"]
stars: 15
forks: 2
openIssues: 15
closedIssues: 141
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2019-09-14T14:01:32Z"
lastCommitAt: "2026-12-03T01:53:42Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "under_pressure"]
healthScore: 97
undervaluedScore: 71
maintainers: ["unhappychoice"]
openGraphImageUrl: "https://opengraph.githubassets.com/5b50c97ed1665a07f589adf39f0b59a70ef4a0a66a678f72fc82892b8c795584/irasutoya-tools/irasutoya"
---

# Irasutoya

Irasutoya is a gem for Ruby developers who want to find [いらすとや](https://www.irasutoya.com) illustrations and fetch their details from code.

## Features

- Search Irasutoya illustrations by keyword.
- Browse illustrations by category or open a random post.
- Read a post's title, description, and image URLs.

## Installation

Irasutoya requires Ruby 3.3 or later.

Add this line to your application's Gemfile:

```ruby
gem 'irasutoya'
```

Run `bundle install` to install the gem from RubyGems. To install it directly without a Gemfile, run:

```sh
gem install irasutoya
```

### Install the development version

Examples marked **Unreleased** require the current development version. To use it, replace the RubyGems entry in your Gemfile with:

```ruby
gem 'irasutoya', github: 'irasutoya-tools/irasutoya', branch: 'master'
```

Run `bundle install`, then use `bundle exec ruby` to run scripts with that version.

## Quick start

Save this example as `find_illustration.rb`:
