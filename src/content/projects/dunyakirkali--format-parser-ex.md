---
repo: "dunyakirkali/format_parser.ex"
name: "format_parser.ex"
description: "File format detection and metadata extraction for Elixir."
readmeQualityOk: true
url: "https://github.com/dunyakirkali/format_parser.ex"
language: "Elixir"
languages: ["Elixir"]
languagePcts: [99]
topics: ["elixir", "hex"]
stars: 24
forks: 2
openIssues: 0
closedIssues: 18
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2018-02-11T20:28:30Z"
lastCommitAt: "2026-12-28T14:29:54Z"
lastReleaseAt: "2025-03-14T08:07:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "funded"]
healthScore: 100
undervaluedScore: 60
maintainers: ["dunyakirkali", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/0fea9e88c55e13cb96ca1e95d9fff44b4b35e8f0d3d15f085937259941e8d33b/dunyakirkali/format_parser.ex"
fundingLinks: ["GITHUB:https://github.com/dunyakirkali", "BUY_ME_A_COFFEE:https://buymeacoffee.com/dunyakirkali"]
---

# FormatParser

**Dependency-free file format detection and metadata extraction for Elixir.**

FormatParser inspects file contents, not filenames, to identify images, audio,
video, documents, fonts, archives and data files. Where supported, it extracts
format-specific metadata, including dimensions, camera information, color profiles,
animation timing, document layers and ebook metadata.

It has no runtime package dependencies and does not shell out to external
programs. The goal is to extract metadata directly from the file rather than to
render, convert or decode its entire contents.

## Installation

Add FormatParser to your `mix.exs`:

```elixir
def deps do
  [
    {:format_parser, "~> 2.21"}
  ]
end
```

Then run `mix deps.get`.

The [Hex package](https://hex.pm/packages/format_parser) and
[HexDocs](https://hexdocs.pm/format_parser) describe published releases.
To try the latest development version, use the Git dependency instead
(pin a commit for reproducible builds):

```elixir
{:format_parser, github: "dunyakirkali/format_parser.ex", branch: "master"}
```
