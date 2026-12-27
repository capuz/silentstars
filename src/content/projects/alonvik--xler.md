---
repo: "alonvik/xler"
name: "xler"
description: "Excel Parser in Elixir using Rust"
readmeQualityOk: true
url: "https://github.com/alonvik/xler"
homepage: "https://github.com/jnylen/xler"
language: "Elixir"
languages: ["Elixir", "Rust"]
languagePcts: [53, 30]
topics: ["excel", "elixir", "rust", "worksheet", "tuple", "parsing-library"]
stars: 7
forks: 4
openIssues: 1
closedIssues: 3
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2019-04-11T21:44:34Z"
lastCommitAt: "2026-12-27T16:45:23Z"
lastReleaseAt: "2026-01-27T11:01:47Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 70
undervaluedScore: 56
maintainers: ["dependabot[bot]", "jnylen"]
openGraphImageUrl: "https://opengraph.githubassets.com/ec2ba0d2b6a6209b3bb358778aaf0b44ab479996cc4a21edb52633c261f5103c/alonvik/xler"
---

# Xler

Xler reads spreadsheets with Calamine and evaluates formulas with IronCalc.

**Calamine supports:**

- excel (xls, xlsx, xlsm, xlsb, xla, xlam)
- opendocument spreadsheets (ods)

## Installation

If [available in Hex](https://hex.pm/docs/publish), the package can be installed
by adding `xler` to your list of dependencies in `mix.exs`:

```elixir
def deps do
  [
    {:xler, "~> 0.6.0"}
  ]
end
```

Documentation can be generated with [ExDoc](https://github.com/elixir-lang/ex_doc)
and published on [HexDocs](https://hexdocs.pm). Once published, the docs can
be found at [https://hexdocs.pm/xler](https://hexdocs.pm/xler).

## Worksheets

To get the worksheets of a file you use:

```elixir
Xler.worksheets("filename.xls")
```

and it will return as a tuple:

```elixir
{:ok, ["Sheet 1"]}
```

## Parse

To get the data of a worksheet you use:

```elixir
Xler.parse("filename.xls", "Sheet 1")
```

and it will return as a tuple:

```elixir
{:ok, [["Date", "Time"]]}
```
