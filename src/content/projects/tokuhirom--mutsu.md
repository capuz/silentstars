---
repo: "tokuhirom/mutsu"
name: "mutsu"
description: "A Raku (Perl 6) interpreter written in Rust with a bytecode VM and WebAssembly support."
readmeQualityOk: true
url: "https://github.com/tokuhirom/mutsu"
homepage: "https://tokuhirom.github.io/mutsu/"
language: "Rust"
languages: ["Rust", "Raku"]
languagePcts: [57, 41]
stars: 40
forks: 4
openIssues: 106
closedIssues: 5131
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-02-05T10:53:07Z"
lastCommitAt: "2026-12-22T19:45:30Z"
lastReleaseAt: "2026-07-05T04:02:46Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 100
undervaluedScore: 53
maintainers: ["claude", "tokuhirom"]
openGraphImageUrl: "https://opengraph.githubassets.com/8ee55e92763fe6d5bf21a337cf53c19bc7a09f88dced12c46ac3ec0129f359de/tokuhirom/mutsu"
---

# mutsu

A Raku (Perl 6) interpreter written in Rust, using a bytecode VM architecture.

mutsu parses Raku source into an AST, compiles it to bytecode, and executes it on a custom VM. It is under active development and improving rapidly, but is **not yet suitable for production use**.

**https://tokuhirom.github.io/mutsu/** (English / 日本語) introduces the project and
the language, with the [manual](https://tokuhirom.github.io/mutsu/manual.html) (installing
and running mutsu, the module search path, `mzef`, compatibility), a
[hands-on Raku tutorial](https://tokuhirom.github.io/mutsu/tutorial.html)
and a [playground](https://tokuhirom.github.io/mutsu/playground.html). Everything on
it runs locally as WebAssembly — the site is running mutsu itself.

To add an editable Raku example to another web page, use the npm package's
drop-in `<mutsu-code>` component, or call the WebAssembly API directly. See
[Run mutsu in a browser](https://github.com/tokuhirom/mutsu/blob/HEAD/docs/browser-embedding.md) for copy-and-paste examples.
