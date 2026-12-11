---
repo: "salsify/avromatic"
name: "avromatic"
description: "Generate Ruby models from Avro schemas"
readmeQualityOk: true
url: "https://github.com/salsify/avromatic"
language: "Ruby"
languages: ["Ruby"]
languagePcts: [100]
topics: ["avro", "hacktoberfest", "gem"]
stars: 91
forks: 16
openIssues: 6
closedIssues: 26
watchers: 35
contributors: 26
recentReleases: 0
createdAt: "2016-05-05T19:36:32Z"
lastCommitAt: "2026-12-11T18:55:27Z"
lastReleaseAt: "2025-03-24T20:02:55Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 96
undervaluedScore: 24
maintainers: ["jturkel"]
openGraphImageUrl: "https://opengraph.githubassets.com/4d9d64c37a7c5fa6861b03a0a3ee5d7d329e888b8a7a58bf52a8b6ec49976c35/salsify/avromatic"
---

# Avromatic

[circleci]: https://circleci.com/gh/salsify/avromatic

`Avromatic` generates Ruby models from [Avro](http://avro.apache.org/) schemas
and provides utilities to encode and decode them.

**This README reflects Avromatic 2.0. Please see the
[1-0-stable](https://github.com/salsify/avromatic/blob/1-0-stable/README.md) branch for Avromatic 1.0.**

## Installation

Add this line to your application's Gemfile:

```ruby
gem 'avromatic'
```

And then execute:

    $ bundle

Or install it yourself as:

    $ gem install avromatic

See the [Logical Types](#logical-types) section below for details on using
Avromatic with unreleased Avro features.

## Usage

### Configuration

`Avromatic` supports the following configuration:
