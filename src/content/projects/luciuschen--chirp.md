---
repo: "LuciusChen/chirp"
name: "chirp"
description: "Browse timelines, read threads, and post to X (Twitter) from Emacs."
readmeQualityOk: true
url: "https://github.com/LuciusChen/chirp"
language: "Emacs Lisp"
languages: ["Emacs Lisp"]
languagePcts: [100]
topics: ["emacs", "emacs-lisp", "twitter", "x"]
stars: 8
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-04-01T04:15:44Z"
lastCommitAt: "2026-11-30T14:13:20Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 71
undervaluedScore: 23
maintainers: ["LuciusChen", "0WD0"]
openGraphImageUrl: "https://opengraph.githubassets.com/6829b0e52ccd1ac278e79bb7eada434d4ca5748d3ffc1de147faf5b0bffdd2e3/LuciusChen/chirp"
---

# chirp.el

> It's called Chirp, in loving memory of the name Twitter.

Chirp is an Emacs client for X/Twitter. Read timelines side by side, follow a thread, or write a post from an Emacs buffer. Chirp talks directly to X’s web API and works in both graphical and terminal Emacs.

## Quick start

Requires GNU Emacs 29.1+ with libxml and Transient 0.4.3+. With Emacs 30 or later, you can install Chirp from GitHub:

```elisp
(use-package chirp
  :vc (:url "https://github.com/LuciusChen/chirp" :rev :newest))
```

For a manual checkout at `~/chirp`, add this to your init file:

```elisp
(add-to-list 'load-path "~/chirp")
(require 'chirp)
```

Run `M-x chirp` to open For You. Chirp looks for a signed-in browser session. If it can’t find one, paste an X request copied as cURL or its Cookie header. See [Sign-in](#sign-in) for other options.

## Commands

Run these with `M-x`. Press `x` in a Chirp view for the actions menu.
