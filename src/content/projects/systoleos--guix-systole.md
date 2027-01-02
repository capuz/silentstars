---
repo: "SystoleOS/guix-systole"
name: "guix-systole"
description: "Medical-image computing packages"
readmeQualityOk: true
url: "https://github.com/SystoleOS/guix-systole"
language: "Scheme"
languages: ["Scheme"]
languagePcts: [75]
stars: 8
forks: 2
openIssues: 2
closedIssues: 49
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2025-02-03T19:26:13Z"
lastCommitAt: "2027-01-01T19:16:15Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 79
maintainers: ["RafaelPalomar"]
openGraphImageUrl: "https://opengraph.githubassets.com/d9b44ed58d3eac4f895bfddef7db39ef442a8636eda5b619303335b091ba3cc8/SystoleOS/guix-systole"
postedAt: "2027-01-01T11:51:20.186Z"
---

# Systole OS GNU Guix Channel for Medical Image Computing

A [GNU Guix](https://guix.gnu.org) channel providing packages for
medical image computing: 3D Slicer and its ecosystem (VTK, ITK, CTK,
OpenIGTLink, PlusToolkit, SlicerIGT, SOFA Framework, ROS 2, ...),
plus a custom SystoleOS installer and `guix deploy` workflow.

Developed at Oslo University Hospital, NTNU, and collaborating
institutions. Most packages aim for eventual upstream inclusion.

## Quick Start

Add the channel to `~/.config/guix/channels.scm`:

```scheme
(cons (channel
        (name 'systole)
        (url "https://github.com/SystoleOS/guix-systole.git")
        (branch "main")
        ;; Authenticate pulls against the channel introduction:
        (introduction
         (make-channel-introduction
          "0898d41446ecbd6eddcbf5d78beae63f7e8a4069"
          (openpgp-fingerprint
           "53A2 D043 E0DC 9249 DF75  ABB6 65D8 96E0 0C10 1DDF"))))
      %default-channels)
```

Then pull and build:

```bash
guix pull
guix build slicer-5.12         # Slicer application (Python-enabled)
guix build slicer-bundle-5.12     # Slicer + all module packages
```
