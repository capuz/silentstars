---
repo: "Dicklesworthstone/franken_textiles"
name: "franken_textiles"
description: "Sewing patterns that demonstrably sew together and fit a specific body, in Rust/Wasm: measured drafting and seam/ease validation, the Anny body model (newborn to adult) fitted from tape, photos and video, a contact-correct cloth drape solver, and print-at-home PDF, DXF, HPGL, cutter and embroidery exports."
readmeQualityOk: true
url: "https://github.com/Dicklesworthstone/franken_textiles"
homepage: "https://franken-textiles.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [63]
topics: ["anthropometry", "apparel", "cloth-simulation", "deterministic", "dxf", "embroidery", "fashion-tech", "garment", "incremental-potential-contact", "pattern-making"]
stars: 14
forks: 0
openIssues: 1
closedIssues: 1
watchers: 1
contributors: 2
recentReleases: 4
createdAt: "2026-10-12T22:57:02Z"
lastCommitAt: "2026-12-27T10:35:29Z"
lastReleaseAt: "2026-12-25T03:43:00Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 50
maintainers: ["Dicklesworthstone"]
openGraphImageUrl: "https://opengraph.githubassets.com/2651038ee2152359756a8d212879b0a6401f89f0c3df8bdd4e2bc5329769900a/Dicklesworthstone/franken_textiles"
---

# FrankenTextiles

**FrankenTextiles is a fitting room for a sewist and a vision-capable AI agent.** Start with a garment
brief, a measured draft or an existing 2D pattern. The agent can sew a candidate on a fitted body in
simulation, look at the result, identify the pattern edge under a pixel and try a different cut. Each
round keeps its inputs, views and checks so the sewist and agent can compare alternatives.

The sewist supplies the design intent. The agent interprets the silhouette, wrinkles and reference
images and chooses a revision. FrankenTextiles checks the flat seams and ease, solves cloth contact,
reports uncertainty and writes the PDFs and manufacturing files. A muslin or dressed photo supplies
the evidence of fit on the wearer.

It is the mechanical core of the `fabric-pattern-creation-and-alteration` agent skill, rebuilt in Rust so it
is deterministic, testable against known answers, and runs in a browser with nothing to install.
