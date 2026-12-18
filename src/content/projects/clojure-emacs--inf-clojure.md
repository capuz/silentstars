---
repo: "clojure-emacs/inf-clojure"
name: "inf-clojure"
description: "Basic interaction with a Clojure subprocess from Emacs"
readmeQualityOk: true
url: "https://github.com/clojure-emacs/inf-clojure"
language: "Emacs Lisp"
languages: ["Emacs Lisp"]
languagePcts: [100]
topics: ["clojure-repl", "socket-repl", "clojure", "clojurescript", "emacs", "repl"]
stars: 261
forks: 45
openIssues: 7
closedIssues: 80
watchers: 14
contributors: 51
recentReleases: 0
createdAt: "2014-12-03T16:34:56Z"
lastCommitAt: "2026-12-18T09:56:53Z"
lastReleaseAt: "2026-02-27T06:58:07Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "legacy_hero", "funded"]
healthScore: 95
undervaluedScore: 27
maintainers: ["bbatsov"]
openGraphImageUrl: "https://opengraph.githubassets.com/5dca6f7069d1684cc8997aea2af680655ed10ecc242a623c22c322d12126989c/clojure-emacs/inf-clojure"
fundingLinks: ["GITHUB:https://github.com/bbatsov", "PATREON:https://patreon.com/bbatsov", "CUSTOM:https://www.paypal.me/bbatsov"]
---

# inf-clojure

This package provides basic interaction with a Clojure subprocess (REPL).
It's based on ideas from the popular `inferior-lisp` package.

`inf-clojure` has two components - a nice REPL buffer (`inf-clojure-mode`) and a REPL
interaction minor mode (`inf-clojure-minor-mode`), which extends `clojure-mode`
with commands to evaluate forms directly in the REPL.

> **Important**
>
>
> This documentation tracks the `master` branch of `inf-clojure`. Some of
> the features and settings discussed here might not be available in
> older releases (including the current stable release). Please, consult
> the relevant git tag (e.g. 2.2.0) if you need documentation for a
> specific `inf-clojure` release.

## Overview

`inf-clojure` aims to expose the extensive self-documenting features of Clojure
REPLs via an Emacs package. `inf-clojure` is extremely simple and does not require special tooling.
It supports the following REPLs:

- Clojure
- ClojureScript
- ClojureCLR (via [clr.tools.deps](https://github.com/clojure/clr.tools.deps))
- [Planck](https://github.com/planck-repl/planck)
- [Joker](https://joker-lang.org/)
- [babashka](https://github.com/babashka/babashka)
