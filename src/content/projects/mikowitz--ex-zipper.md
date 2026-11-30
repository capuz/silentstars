---
repo: "mikowitz/ex_zipper"
name: "ex_zipper"
description: "Elixir implementation of Huet's zippers."
readmeQualityOk: true
url: "https://github.com/mikowitz/ex_zipper"
language: "Elixir"
languages: ["Elixir"]
languagePcts: [100]
stars: 10
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 1
createdAt: "2017-11-16T18:45:29Z"
lastCommitAt: "2026-11-30T19:27:42Z"
lastReleaseAt: "2026-11-30T19:23:17Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 90
undervaluedScore: 37
maintainers: ["mikowitz"]
openGraphImageUrl: "https://opengraph.githubassets.com/dfffbfac9b4fff135e39779e36b1ce4f829a0df316b5a19187fd99f03858bbba/mikowitz/ex_zipper"
---

# ExZipper

An Elixir implementation of [Huet's Zipper][huet], with gratitude to Rich Hickey's
[Clojure implementation][clojure].

## Installation

```elixir
@deps [
  ex_zipper: "~> 1.0"
]
```

## Usage

Below is an outline of the API provided by `ExZipper.Zipper`. See the full
documentation [here](https://hexdocs.pm/ex_zipper/ExZipper.Zipper.html) for usage examples

### Creating zippers

`ExZipper.Zipper` provides one zipper construction function for working with plain lists,
`ExZipper.Zipper.list_zipper/1`

    iex> Zipper.list_zipper([1,[],2,[3,[4,5]]])

For other tree shapes, define a module that implements the `ExZipper.Tree`
behaviour and pass it, along with your root data structure, to
`ExZipper.Zipper.new/2`. The behaviour has three callbacks:

1. `branch?/1` returns whether a node is a branch (a node that can have
   children, even if it currently has none)
2. `children/1` returns the children of a branch node, in order
3. `make_node/2` returns a new node built from an existing node and a new
   list of children. For any branch `node`, `children(make_node(node, kids))`
   must equal `kids`, or edits made through the zipper will be lost when the
   tree is rebuilt
