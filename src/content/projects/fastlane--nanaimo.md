---
repo: "fastlane/Nanaimo"
name: "Nanaimo"
description: "A native ruby implementation of ASCII plist parsing & serializing"
readmeQualityOk: true
url: "https://github.com/fastlane/Nanaimo"
language: "Ruby"
languages: ["Ruby"]
languagePcts: [100]
stars: 40
forks: 8
openIssues: 3
closedIssues: 11
watchers: 7
contributors: 19
recentReleases: 0
createdAt: "2016-09-08T15:08:13Z"
lastCommitAt: "2026-12-07T10:34:20Z"
lastReleaseAt: "2018-03-22T23:56:08Z"
status: "thriving"
tags: ["legacy_hero", "funded"]
healthScore: 85
undervaluedScore: 43
maintainers: ["lacostej", "dependabot[bot]", "iBotPeaches"]
openGraphImageUrl: "https://opengraph.githubassets.com/d427fcc76b409ab405ddbacf4f803da3796ef5e3d98a785c2f103c6f651ebca4/fastlane/Nanaimo"
fundingLinks: ["OPEN_COLLECTIVE:https://opencollective.com/fastlane"]
---

# Nanaimo

Nanaimo is a simple library that implements ASCII Plist serialization and
deserialization, entirely with native Ruby code (and zero dependencies). It
also comes with out-of-the-box support for serializing Xcode projects (complete
with annotations) and XML plists.

## Installation

Add this line to your application's Gemfile:

```ruby
gem 'nanaimo'
```

And then execute:

    $ bundle

Or install it yourself as:

    $ gem install nanaimo

## Usage

```ruby
require 'nanaimo'

# parse a native ruby object from an ascii plist file
project_hash = Nanaimo::Reader
  .from_file("App.xcodeproj/project.pbxproj")
  .parse!
  .as_ruby

# change that object
project_hash['...'] = '...'

# re-serialize it
ascii_plist_string = Nanaimo::Writer.new(Nanaimo::Plist.new(project_hash, :ascii)).write
```

## Development

After checking out the repo, run `bin/setup` to install dependencies. Then, run `rake spec` to run the tests. You can also run `bin/console` for an interactive prompt that will allow you to experiment.
