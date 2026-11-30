---
repo: "oktana-coop/automerge-pandoc"
name: "automerge-pandoc"
description: "Automerge Rich Text to/from Pandoc AST"
readmeQualityOk: true
url: "https://github.com/oktana-coop/automerge-pandoc"
language: "Haskell"
languages: ["Haskell"]
languagePcts: [100]
topics: ["automerge", "converter", "crdt", "pandoc", "rich-text", "haskell"]
stars: 9
forks: 0
openIssues: 1
closedIssues: 0
watchers: 3
contributors: 3
recentReleases: 0
createdAt: "2024-12-11T09:11:19Z"
lastCommitAt: "2026-11-30T14:16:24Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 72
undervaluedScore: 28
maintainers: ["arisgk"]
openGraphImageUrl: "https://opengraph.githubassets.com/45c024fb77b1be92c65afb833a955999652936ea25586f5709d605aa7857c9af/oktana-coop/automerge-pandoc"
fundingLinks: ["GITHUB:https://github.com/oktana-coop", "OPEN_COLLECTIVE:https://opencollective.com/oktana"]
---

# automerge-pandoc

CLI tool that converts [Automerge rich text](https://automerge.org/docs/reference/documents/rich-text/) to/from other formats, leveraging [Pandoc](https://pandoc.org/). Built using [Haskell](https://www.haskell.org/).

## How it Works

[Automerge Spans](https://automerge.org/automerge/api-docs/js/types/next.Span.html) (their JSON format) are used as the representation of Automerge rich text. When converting from Automerge spans to other formats, a conversion to the Haskell [Pandoc](https://hackage.haskell.org/package/pandoc-types-1.23.1/docs/Text-Pandoc-Definition.html) type is done first. This type corresponds to Pandoc's model for rich text. Then, Pandoc can handle producing an output to any of its supported formats. The inverse operation (other formats to Automerge spans) are done by first converting to the `Pandoc` model and then mapping it to the Automerge spans. Reading from and writing to various formats using Pandoc is based on its [simple example](https://pandoc.org/using-the-pandoc-api.html#a-simple-example).
