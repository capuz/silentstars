---
repo: "marcoroth/cruise"
name: "cruise"
description: "A fast, OS-native file watcher for Ruby."
readmeQualityOk: true
url: "https://github.com/marcoroth/cruise"
language: "Ruby"
languages: ["Ruby", "Rust"]
languagePcts: [57, 31]
topics: ["filewatcher", "ruby", "fsevents", "inotify", "native-extension", "notify-rs"]
stars: 14
forks: 1
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 1
createdAt: "2026-03-24T16:33:26Z"
lastCommitAt: "2026-12-27T18:24:05Z"
lastReleaseAt: "2026-12-18T11:52:44Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 73
undervaluedScore: 30
maintainers: ["marcoroth"]
openGraphImageUrl: "https://opengraph.githubassets.com/770f816d9a4512a29fe21823a4475e62d085276e658e12aadac59a0811c2f49b/marcoroth/cruise"
fundingLinks: ["GITHUB:https://github.com/marcoroth"]
---

Cruise was originally built to power file watching in the [Herb](https://herb-tools.dev) dev server, none of the existing Ruby watchers were quite reliable enough for the realtime hot reloading that a local development server and workflow needs. It also works standalone for any project that needs to react to file changes.

## Installation

**Add to your Gemfile:**

```ruby
gem "cruise"
```

**Or install directly:**

```bash
gem install cruise
```

Precompiled native gems are available for macOS and Linux. If a precompiled gem isn't available for your platform, it will compile from source (requires Rust).

## Usage

### Basic Example

Watch a directory for changes:

```ruby
require "cruise"

Cruise.watch("app/views") do |event|
  puts "#{event.kind}: #{event.path}"
end
```

The callback receives a `Cruise::Event` with two attributes:
