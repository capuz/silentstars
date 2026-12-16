---
repo: "siliconcompiler/scgallery"
name: "scgallery"
description: "SiliconCompiler Design Gallery"
readmeQualityOk: true
url: "https://github.com/siliconcompiler/scgallery"
language: "Verilog"
languages: ["Verilog"]
languagePcts: [71]
stars: 82
forks: 12
openIssues: 0
closedIssues: 6
watchers: 5
contributors: 5
recentReleases: 0
createdAt: "2023-06-10T18:00:21Z"
lastCommitAt: "2026-12-16T16:42:40Z"
lastReleaseAt: "2024-09-20T16:19:25Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 96
undervaluedScore: 49
maintainers: ["gadfort", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/59f2790235128dbcebd4278e06655fead9d80df6f87ca551c924290d0173edae/siliconcompiler/scgallery"
---

# SiliconCompiler Design Gallery
Design gallery for [SiliconCompiler](https://github.com/siliconcompiler/siliconcompiler).
This library uses the rtl2gds flow in SiliconCompiler to compile the designs from RTL to a GDS file.

# To install:
Utilize the same python environment as SiliconCompiler.

    git clone https://github.com/siliconcompiler/scgallery.git
    cd scgallery
    python3 -m pip install .

# To run a design:

    sc-gallery -design sha512  # Will run on all supported targets
    sc-gallery -design sha512 -target asap7_demo  # Will only run on asap7
    sc-gallery -target asap7_demo  # Will run all designs supported on asap7
    sc-gallery  # Will run all designs on all targets

# To run with the fast constraints:

    sc-gallery -sdc_group sdc_fast -design sha512  # Uses <library>-fast.sdc in place of <library>.sdc
