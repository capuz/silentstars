---
repo: "ciprianveg/gb10-hyperflare"
name: "gb10-hyperflare"
description: "Flare (hyperflare) serving for Kimi K3.1 on 16x DGX Spark GB10 (SM121) TP16 over RoCE — fork binary, exported core pipeline, cluster implementation notes"
readmeQualityOk: true
url: "https://github.com/ciprianveg/gb10-hyperflare"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [60, 37]
stars: 15
forks: 4
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-11-26T12:33:19Z"
lastCommitAt: "2026-12-21T19:48:53Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 79
undervaluedScore: 43
maintainers: ["ciprianveg", "ciprianV"]
openGraphImageUrl: "https://opengraph.githubassets.com/03a62771c3805b607f5a5b41ec6cd25ae19cef7798a9996ec9af4b369c020220/ciprianveg/gb10-hyperflare"
---

---
license: mit
base_model: moonshotai/Kimi-K3.1-Pro
draft_model: Inferact/Kimi-K3.1-Pro-DSpark
tags:
- flare
- kimi
- gb10
- sm121
- tp16
- roce
- dgx-spark
library_name: flare
pipeline_tag: text-generation
---

# Kimi-K3.1-Pro — Flare runtime for 16x DGX Spark GB10 (TP16 over RoCE)

> **Updates:** follow [@ciprianveg on X](https://x.com/ciprianveg) to be notified when the next improved core is published.

Kimi-K3.1-Pro prepared as a Flare runtime core for a 16-node NVIDIA DGX Spark
(GB10 / SM121) cluster serving tensor-parallel 16 over the RoCE fabric.

## Performance

~890 tok/s prefill; 51 tok/s coding; 30 tok/s prose.

Measured configuration for the coding figure: **adaptive NST6** (`--mtp-draft-tokens 6
--mtp-adaptive-verification`), GPU clocks capped at **2300 MHz** (`nvidia-smi -lgc 0,2300`),
`content-bench code 12000`, thinking excluded (content2000), warm server: **51.26 tok/s**.
At the same cap the previous adaptive NST7 default measured 48.40 tok/s — same acceptance per
round (3.98 vs 4.05 tokens/round) but 1,183 vs 1,353 rounds for the same content, i.e. the 7th
draft slot cost more than it accepted. Prefill and prose figures are in the v4 depth table below.
