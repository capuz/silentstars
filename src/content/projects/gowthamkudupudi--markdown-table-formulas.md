---
repo: "GowthamKudupudi/markdown-table-formulas"
name: "markdown-table-formulas"
description: "Spread-sheet style tables in Markdown for Emacs"
readmeQualityOk: true
url: "https://github.com/GowthamKudupudi/markdown-table-formulas"
language: "Emacs Lisp"
languages: ["Emacs Lisp"]
languagePcts: [100]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-26T04:00:13Z"
lastCommitAt: "2026-12-28T16:12:57Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 19
maintainers: ["GowthamKudupudi"]
openGraphImageUrl: "https://opengraph.githubassets.com/40d386f38e732c2ad13ed1a4ab756d3cff412454c88dca001cfd20c27e6d27ab/GowthamKudupudi/markdown-table-formulas"
---

Evaluate spreadsheet-style formulas in Markdown pipe tables in place using `TBLFM` comments, without converting to Org mode.

## Installation

```elisp
(add-to-list 'load-path "~/path/to/markdown-table-formulas")
(require 'markdown-table-formulas)
(add-hook 'markdown-mode-hook #'markdown-table-formulas-mode)
(add-hook 'gfm-mode-hook #'markdown-table-formulas-mode)
(add-hook 'markdown-ts-mode-hook #'markdown-table-formulas-mode)
```

## Usage

Add a `TBLFM` HTML comment immediately after a table, then evaluate it:

```markdown
### Ledger

| Item   | Qty | Price | Total |
|--------|----:|------:|------:|
| Widget |   2 | 10.00 |       |
| Gadget |   3 | 20.00 |       |
| Total  |     |       |       |

```

```markdown
| Item   | Qty | Price | Total |
|--------|----:|------:|------:|
| Widget |   2 | 10.00 |    20 |
| Gadget |   3 | 20.00 |    60 |
| Total  |     |       |    80 |
```

Commands:

- `M-x markdown-table-formulas-evaluate` (`C-c C-c`) — evaluate table at point
- `M-x markdown-table-formulas-evaluate-buffer` (`S-C-c S-C-c`) — evaluate all tables in buffer
