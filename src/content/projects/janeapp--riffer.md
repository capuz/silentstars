---
repo: "janeapp/riffer"
name: "riffer"
description: "The all-in-one Ruby framework for building AI-powered applications and agents."
readmeQualityOk: true
url: "https://github.com/janeapp/riffer"
homepage: "http://riffer.ai/"
language: "Ruby"
languages: ["Ruby"]
languagePcts: [98]
topics: ["agents", "ai", "llm", "ruby"]
stars: 13
forks: 6
openIssues: 14
closedIssues: 53
watchers: 1
contributors: 8
recentReleases: 0
createdAt: "2025-12-18T22:39:49Z"
lastCommitAt: "2026-12-16T00:03:52Z"
lastReleaseAt: "2026-01-10T16:32:39Z"
status: "thriving"
tags: []
healthScore: 95
undervaluedScore: 73
maintainers: ["bottrall", "cloetzi", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/6433328093cbdb57e479db2e18344fc4118974535530e686de91bde10a202ad6/janeapp/riffer"
---

# Riffer

The all-in-one Ruby framework for building AI-powered applications and agents.

## Requirements

- Ruby 3.3, 3.4, or 4.0

## Installation

Install the released gem:

```bash
gem install riffer
```

Or add to your application's Gemfile:

```ruby
gem 'riffer'
```

## Quick Start

```ruby
require 'riffer'

# Configure your provider
Riffer.configure do |config|
  config.openai.api_key = ENV['OPENAI_API_KEY']
end

# Define an agent
class EchoAgent < Riffer::Agent
  model 'openai/gpt-5-mini'
  instructions 'You are an assistant that repeats what the user says.'
end

# Use the agent
agent = EchoAgent.new
puts agent.generate('Hello world')
```

## Documentation

Comprehensive guides live at [riffer.ai](https://riffer.ai):
