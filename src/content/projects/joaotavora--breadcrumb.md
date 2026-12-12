---
repo: "joaotavora/breadcrumb"
name: "breadcrumb"
description: "Emacs headerline indication of where you are in a large project"
readmeQualityOk: true
url: "https://github.com/joaotavora/breadcrumb"
language: "Emacs Lisp"
languages: ["Emacs Lisp"]
languagePcts: [100]
stars: 278
forks: 21
openIssues: 9
closedIssues: 35
watchers: 7
contributors: 10
recentReleases: 0
createdAt: "2023-05-12T11:42:59Z"
lastCommitAt: "2026-12-12T21:31:51Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 75
undervaluedScore: 25
maintainers: ["joaotavora", "bcc32"]
openGraphImageUrl: "https://opengraph.githubassets.com/3718660e10d35b9ee8dbbd2e5b7b6f7292067b59c46a0913f2137229b5b66e47/joaotavora/breadcrumb"
---

# M-x breadcrumb-mode

## Usage

Breadcrumbs are sequences of short strings indicating where you are in
some big tree-like maze that is probably your code.  Hopefully the
screenshot above clears it up.

* `M-x breadcrumb-mode` is a global mode.  Shows breadcrumbs in the
  header line.  Will try to turn itself on conservatively and only if
  there's a project.

* `M-x breadcrumb-local-mode` is the buffer-local version, if you
  don't want the default heuristics for turning it on everywhere.

* `M-x breadcrumb-opinionated-mode` is if you're feeling
  [naughty](#an-opinionated-mode-line).
   
There's not much more to it.  Breadcrumb will try to query `imenu.el`
and `project.el` for the best information.

## Installation

You can download breadcrumb via GNU Elpa with `M-x package-install RET breadcrumb RET`

Or if you'd like to install it manually you can download `breadcrumb.el` and put it in 
your `load-path` similar to `(add-to-list 'load-path "~/path/to/breadcrumb.el")`

## More usage

If you want some leet modeline you may also manually put the mode-line
constructs

 ```lisp
(:eval (breadcrumb-imenu-crumbs))
```

and

```lisp
(:eval (breadcrumb-project-crumbs))
```
