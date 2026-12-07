---
repo: "Finn-Lab/trapiche"
name: "trapiche"
description: "Multi-source biome classification from text and taxonomy"
readmeQualityOk: true
url: "https://github.com/Finn-Lab/trapiche"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 5
forks: 5
openIssues: 5
closedIssues: 0
watchers: 4
contributors: 5
recentReleases: 5
createdAt: "2024-03-03T23:37:28Z"
lastCommitAt: "2026-12-07T12:32:30Z"
lastReleaseAt: "2026-10-20T14:58:29Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 67
undervaluedScore: 58
maintainers: ["SantiagoSanchezF", "github-actions[bot]", "mberacochea"]
openGraphImageUrl: "https://opengraph.githubassets.com/1778d20d32860dee5f1107ffb58d537285dd6132e2bfa1ce12c37d3eab98c40f/Finn-Lab/trapiche"
---

Trapiche — Multi-source biome classification from text and taxonomy
===========================================================

Trapiche is an open-source tool for biome classification in metagenomic studies. The primary interface is **external text predictions**: you supply pre-computed biome labels (from manual curation, an external LLM, or any other source) directly in the input, and Trapiche uses them as constraints to guide its taxonomy-based deep classifier. A built-in BERT classifier is available as a lightweight fallback when no external labels are provided.

Trapiche combines two complementary sources of information:

- **Text-based** (primary): pre-computed biome labels supplied via `ext_text_pred_project` / `ext_text_pred_sample`, or — as a fallback — the built-in LLM-based classifier operating on free-text project/sample descriptions.
- **Taxonomy-based**: a community-embedding of taxonomic profiles is fed to a feed-forward model for deep biome lineage prediction.

By integrating both views, Trapiche improves accuracy and robustness in biome classification.
