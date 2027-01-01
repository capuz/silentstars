---
repo: "rugaroo-ruby/rugaroo"
name: "rugaroo"
description: "Rugaroo, Ruby to Go transpiler."
readmeQualityOk: true
url: "https://github.com/rugaroo-ruby/rugaroo"
homepage: "https://rugaroo.dev/"
language: "Go"
languages: ["Go", "Ruby"]
languagePcts: [65, 34]
stars: 7
forks: 0
openIssues: 7
closedIssues: 197
watchers: 0
contributors: 3
recentReleases: 4
createdAt: "2026-09-26T21:27:41Z"
lastCommitAt: "2027-01-01T11:40:30Z"
lastReleaseAt: "2026-12-29T18:16:07Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 64
maintainers: ["jtarchie"]
openGraphImageUrl: "https://opengraph.githubassets.com/0599b4b469c4c52cfa363b3d2f21b7974660ea8adc790d5529e0e08ec27f5c85/rugaroo-ruby/rugaroo"
---

Compile typed Ruby to a native Go binary.<br>

A [rougarou](https://en.wikipedia.org/wiki/Rougarou) is a shape-shifter from
Cajun folklore. This one turns Ruby into Go.

rugaroo reads a Ruby program whose methods carry
[rbs-inline](https://github.com/soutaro/rbs-inline) type annotations
(`#: (String) -> Integer` comments), translates it to a single Go file, and
builds it with the Go toolchain. The result is a static executable with no
Ruby interpreter and no runtime library: Ruby's core classes are compiled in
from a prelude that is itself written in Ruby.

The source stays plain Ruby. Every program rugaroo accepts also runs on MRI
(the standard `ruby`) unchanged, and the test suite holds rugaroo to that: for
each example, the compiled binary's stdout and exit code must match
`ruby main.rb` byte for byte.

> **Status:** the core language, core classes and most of the standard library
> are **stable**: tested against MRI, and a difference is a bug. Gems, `fiddle`
> and a few newer features are **experimental**. It is not a drop-in
> replacement for `ruby`; [docs/support.md](https://github.com/rugaroo-ruby/rugaroo/blob/HEAD/docs/support.md) says what is in
> which tier.
