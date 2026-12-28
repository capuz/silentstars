---
repo: "LRFP-Team/Bypasser"
name: "Bypasser"
description: "This is a developing rooting-layer system module for systematically bypassing environment detection related to LRFP for Android devices, where the abbreviation \"LRFP\" stands for Low-level, Rooting, Frameworks, and Plugins."
readmeQualityOk: true
url: "https://github.com/LRFP-Team/Bypasser"
language: "C++"
languages: ["C++"]
languagePcts: [89]
topics: ["plugins", "android", "bypassers", "detectors", "frameworks", "implementers", "low-level", "lrfp", "rooting"]
stars: 81
forks: 11
openIssues: 0
closedIssues: 3
watchers: 3
contributors: 3
recentReleases: 0
createdAt: "2025-01-08T15:39:02Z"
lastCommitAt: "2026-12-28T14:40:48Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 74
undervaluedScore: 33
maintainers: ["yueryang"]
openGraphImageUrl: "https://opengraph.githubassets.com/1ab95d0c8261649f3069711dbe7f655747459b54d36edd8c0d93ae10e3f3c13b/LRFP-Team/Bypasser"
---

# Bypasser

This is a developing rooting-layer system module for systematically bypassing environment detection related to LRFP for Android devices, where the abbreviation "LRFP" stands for Low-level, Rooting, Frameworks, and Plugins. 

The currently supported features are as follows. 

- [``src/action.sh``](https://github.com/LRFP-Team/Bypasser/blob/HEAD/src/action.sh) and its two subscripts (will only take effect when users install this module or click the ``action`` button in the root manager)
  - Welcome (0b0000X): Perform built-in configurations for this module. 
  - Update (0b000X0): Perform regular dynamic updates for [``src/actionA.sh``](https://github.com/LRFP-Team/Bypasser/blob/HEAD/src/actionA.sh)/[``src/actionB.sh``](https://github.com/LRFP-Team/Bypasser/blob/HEAD/src/actionB.sh), the specified generator, and the web UI, including the database. Network access to GitHub is required. 
  - Zygisk Traces (0b00X00): Deploy correct configurations for different Zygisk solutions according to the Zygisk implementation, Shamiko, NoHello, and Zygisk Assistant modules used.
