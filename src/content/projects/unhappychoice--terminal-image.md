---
repo: "unhappychoice/terminal_image"
name: "terminal_image"
description: ":desktop_computer: Show high resolution images on your terminal !"
readmeQualityOk: true
url: "https://github.com/unhappychoice/terminal_image"
language: "Ruby"
languages: ["Ruby"]
languagePcts: [99]
topics: ["terminal", "image", "ruby", "cli", "high-resolution", "iterm2", "libsixel", "library", "command-line-tool", "command-line"]
stars: 43
forks: 6
openIssues: 27
closedIssues: 31
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2019-09-16T02:12:21Z"
lastCommitAt: "2026-12-03T02:54:13Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "under_pressure"]
healthScore: 90
undervaluedScore: 51
maintainers: ["unhappychoice"]
openGraphImageUrl: "https://opengraph.githubassets.com/a8211970b96e34ce7577f91e8fcb3a81174e4bf1cb4ce9e406ff0de828d21a8d/unhappychoice/terminal_image"
---

# TerminalImage

TerminalImage is a library to show images on terminals. 
TerminalImage supports [iTerm2](https://iterm2.com/index.html) and terminals with [libsixel](https://github.com/saitoha/libsixel) installed. Support for [Kitty](#kitty) is unreleased.
When none of these backends apply, images fall back to 24-bit ANSI colors (see [Fallback](#fallback)).

## Installation

To install from [RubyGems](https://rubygems.org/gems/terminal_image), add this line to your application's Gemfile. RubyGems version `1.1.0` does not support Kitty.

```ruby
gem 'terminal_image'
```

To use Kitty graphics, use this Git dependency in your Gemfile and run `bundle install`.
The pinned commit is from `master` and includes Kitty support.

```ruby
gem 'terminal_image', github: 'unhappychoice/terminal_image', ref: '0db6e50747a68a6e6afc01d62ca25e1848290e86'
```

For Sixel output, install `libsixel`'s `img2sixel` command following https://github.com/saitoha/libsixel#install

## Usage

See the [getting started guide](https://github.com/unhappychoice/terminal_image/blob/HEAD/docs/getting-started.md) for a first walkthrough.
