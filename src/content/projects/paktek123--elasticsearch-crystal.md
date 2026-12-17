---
repo: "paktek123/elasticsearch-crystal"
name: "elasticsearch-crystal"
description: "Converting the Ruby Elasticsearch Library to Crystal"
readmeQualityOk: true
url: "https://github.com/paktek123/elasticsearch-crystal"
language: "Crystal"
languages: ["Crystal"]
languagePcts: [100]
topics: ["crystal"]
stars: 36
forks: 6
openIssues: 118
closedIssues: 16
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2017-04-08T16:49:23Z"
lastCommitAt: "2026-12-17T10:23:30Z"
lastReleaseAt: "2019-10-19T17:16:22Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "under_pressure"]
healthScore: 67
undervaluedScore: 30
maintainers: ["paktek123"]
openGraphImageUrl: "https://opengraph.githubassets.com/90bf0f42f2074eb6a38fa01be356def64a7e74cb31bb5939add4ed00e4070d67/paktek123/elasticsearch-crystal"
---

# Elasticsearch-crystal

Elasticsearch Library for Crystal Lang. Heavily inspired by Ruby Elasticsearch Library.

## Installation

```
dependencies:
  elasticsearch-crystal:
    github: paktek123/elasticsearch-crystal
    version: ~> 0.14
```

## Usage

```
require "elasticsearch-crystal/elasticsearch/api"

client = Elasticsearch::API::Client.new({:host => "localhost", :port => 9250})

# create an index
client.indices.create({:index => "test_index", :body => {"mappings" => {"type_1" => {} of String => String}}})
client.cat.indices

# For getting back JSON 

client.cat.indices({:format => "json"}).as(JSON::Any)
```
