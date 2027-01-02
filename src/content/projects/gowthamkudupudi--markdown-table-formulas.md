---
repo: "GowthamKudupudi/markdown-table-formulas"
name: "markdown-table-formulas"
description: "Spread-sheet style tables in Markdown for Emacs"
readmeQualityOk: true
url: "https://github.com/GowthamKudupudi/markdown-table-formulas"
language: "Emacs Lisp"
languages: ["Emacs Lisp"]
languagePcts: [100]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-26T04:00:13Z"
lastCommitAt: "2027-01-02T05:35:08Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 27
maintainers: ["GowthamKudupudi"]
openGraphImageUrl: "https://opengraph.githubassets.com/8dfbc25511538ba63491b6a5e2ea5f48efba7a7b413f04fe2749179c7c43a033/GowthamKudupudi/markdown-table-formulas"
promoted: true
---

Evaluate formulas in Markdown pipe tables in place using fenced
`elisp`, `a1-tblfm`, and `org-tblfm` code blocks or `TBLFM` HTML
comments, without converting to Org mode.

## Installation

```elisp
(add-to-list 'load-path "~/path/to/markdown-table-formulas")
(require 'markdown-table-formulas)
(add-hook 'markdown-mode-hook #'mtf-mode)
(add-hook 'gfm-mode-hook #'mtf-mode)
(add-hook 'markdown-ts-mode-hook #'mtf-mode)
```

The `mtf-` prefix is short for **Markdown Table Formulas**.

## Org-style and A1 formulas

A 
````markdown
| Item   | Qty | Price | Total |
|--------|----:|------:|------:|
| Widget |   2 |   100 |       |
| Gadget |   3 |    20 |       |
````
Put an `` tag after the table and do `C-c C-c`:
````markdown
### Inventory
| Item   | Qty | Price | Total |
|--------|----:|------:|------:|
| Widget |   2 |   100 |   200 |
| Gadget |   3 |    20 |    60 |

````

The equivalent A1-style block can use column or explicit references:
````markdown

````

formulas separated by `;`, `::`, or separate lines.

References and destinations include:
