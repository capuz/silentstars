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
openIssues: 16
closedIssues: 18
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2019-09-16T02:12:21Z"
lastCommitAt: "2026-11-30T14:14:31Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "under_pressure"]
healthScore: 89
undervaluedScore: 51
maintainers: ["unhappychoice", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/a8211970b96e34ce7577f91e8fcb3a81174e4bf1cb4ce9e406ff0de828d21a8d/unhappychoice/terminal_image"
---

# TerminalImage

TerminalImage is a library to show images on terminals. 
TerminalImage supports [iTerm2](https://iterm2.com/index.html), [Kitty](https://sw.kovidgoyal.net/kitty/graphics-protocol/) for PNG images, and terminals with [libsixel](https://github.com/saitoha/libsixel) installed.
When none of these backends apply, images fall back to 24-bit ANSI colors (see [Fallback](#fallback)).

## Installation

Add this line to your application's Gemfile:

```ruby
gem 'terminal_image'
```

For Sixel output, install `libsixel`'s `img2sixel` command following https://github.com/saitoha/libsixel#install

## Usage

```ruby
# Print image by File object
TerminalImage.show(File.open('your-image-path.png'))

# Print image from URL
TerminalImage.show_url('https://raw.githubusercontent.com/unhappychoice/terminal_image/master/images/sample.png')

# Get encoded string ready to be displayed 
string = TerminalImage.encode(File.open('your-image-path.png'))

# Get encoded string ready to be displayed from URL
string = TerminalImage.encode_url('https://raw.githubusercontent.com/unhappychoice/terminal_image/master/images/sample.png')
```
