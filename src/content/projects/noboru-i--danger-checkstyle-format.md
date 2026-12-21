---
repo: "noboru-i/danger-checkstyle_format"
name: "danger-checkstyle_format"
description: "Danger plugin for checkstyle formatted xml file."
readmeQualityOk: true
url: "https://github.com/noboru-i/danger-checkstyle_format"
homepage: "https://rubygems.org/gems/danger-checkstyle_format"
language: "Ruby"
languages: ["Ruby"]
languagePcts: [93]
stars: 25
forks: 24
openIssues: 4
closedIssues: 1
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2017-08-29T09:58:11Z"
lastCommitAt: "2026-12-21T14:40:43Z"
lastReleaseAt: "2017-09-07T05:13:46Z"
status: "thriving"
tags: ["legacy_hero", "fork_magnet"]
healthScore: 80
undervaluedScore: 54
maintainers: ["noboru-i-hermes-bot[bot]", "noboru-i", "hermes-agent"]
openGraphImageUrl: "https://opengraph.githubassets.com/eaf27f8d5e10cad7949deb61f94916aa21b40c1dbc84b93d8823f85654949d36/noboru-i/danger-checkstyle_format"
---

# danger-checkstyle_format

[日本語](https://github.com/noboru-i/danger-checkstyle_format/blob/HEAD/README.ja.md)

A Danger plugin that reports warnings from Checkstyle XML files.

## Installation

The plugin on `main` requires Ruby 3.2 or later.

```sh
gem install danger-checkstyle_format
```

## Usage

In your Dangerfile, set the base path for file names in the XML and pass the path to your report:

```ruby
checkstyle_format.base_path = Dir.pwd
checkstyle_format.report 'app/build/reports/checkstyle/checkstyle.xml'
```

To report from an XML string instead, use `checkstyle_format.report_by_text(xml)`. Both methods report inline by default. They accept either the legacy second positional argument or the `inline_mode:` keyword. Passing `false` raises an error because non-inline reporting is not implemented.

## Development and CI

Use the Ruby version in `.ruby-version` and the Bundler version in `Gemfile.lock`:

```sh
bundle install
bundle exec rake spec
```

The `rake spec` task runs RSpec, RuboCop, and `danger plugins lint`. Run it from a clone with a Git remote configured. To rerun tests as files change, use `bundle exec guard`.
