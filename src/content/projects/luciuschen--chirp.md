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
stars: 14
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 2
createdAt: "2026-04-01T04:15:44Z"
lastCommitAt: "2026-12-07T10:30:31Z"
lastReleaseAt: "2026-12-07T10:13:57Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 53
maintainers: ["LuciusChen", "chuxubank", "0WD0"]
openGraphImageUrl: "https://opengraph.githubassets.com/2dcddd36ac470d0a5e26974b6d8c628ec8b188bace84e01b9002a0fcf87f11fb/LuciusChen/chirp"
---

# chirp.el

> It's called Chirp, in loving memory of the name Twitter.

Chirp is an Emacs client for X/Twitter. Read timelines side by side, follow a thread, or write a post from an Emacs buffer. Chirp talks directly to X's web API and works in both graphical and terminal Emacs. For reading Twitter through Gnus, see [nntwitter](https://github.com/dickmao/nntwitter).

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

On Windows, [sign in from the clipboard](#sign-in) on first use. On macOS and Linux, run `M-x chirp` to import your browser session and open For You.

## Sign-in

**Windows.** Use the browser where you normally sign in to X.
