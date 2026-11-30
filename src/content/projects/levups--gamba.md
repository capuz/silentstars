---
repo: "levups/gamba"
name: "gamba"
description: "Writes PDF files with Prawn's API, faster and lighter"
readmeQualityOk: true
url: "https://github.com/levups/gamba"
homepage: "https://levups.github.io/gamba/"
language: "Ruby"
languages: ["Ruby"]
languagePcts: [100]
topics: ["pdf", "pdf-generation", "performance", "prawn", "rails", "ruby", "drop-in-replacement", "factur-x", "pdf-a", "pdf-generator"]
stars: 5
forks: 0
openIssues: 12
closedIssues: 19
watchers: 1
contributors: 3
recentReleases: 10
createdAt: "2026-11-03T16:13:18Z"
lastCommitAt: "2026-11-30T15:20:17Z"
lastReleaseAt: "2026-11-29T13:44:43Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 91
undervaluedScore: 60
maintainers: ["czj", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/f355acc27f5bfa8d0dbe9e08a57f6c0e89161f07e83fc849d03dac283702f86a/levups/gamba"
discussionCount: 0
---

# Gamba

Gamba is a Ruby library that writes PDF files: invoices, reports, labels, anything you can lay out as text, tables,
images and shapes. You describe the layout, stacks, rows, tables, headers and footers, and Gamba measures it, places
it, breaks pages where a reader expects them, and tags the result for screen readers.

It also runs code written for [Prawn](https://github.com/prawnpdf/prawn) 2.5, the most widely used PDF library for
Ruby, and for its companions prawn-table and prawn-svg, unchanged and down to the pixel: a one-page invoice renders
about four times faster and the file is a quarter lighter (see [Performance](#performance)). An application moves
from one API to the other one block at a time ([the migration guide](https://levups.github.io/gamba/migration.html)).

Website and guide: https://levups.github.io/gamba/

Coding agents can start from <https://levups.github.io/gamba/llms.txt>, or read this README and the
website's pages as one Markdown file: <https://levups.github.io/gamba/llms-full.txt>.

## Installation

Gamba needs Ruby 3.3 or later. In your Gemfile:

```ruby
gem "gamba"
```
