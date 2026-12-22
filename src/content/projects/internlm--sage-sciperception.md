---
repo: "InternLM/Sage-SciPerception"
name: "Sage-SciPerception"
description: "Scientific perception for language models: connect crystals, spectra, biological sequences and biosignals through trained projectors."
readmeQualityOk: true
url: "https://github.com/InternLM/Sage-SciPerception"
homepage: "https://internlm.github.io/Sage-SciPerception/"
language: "Python"
languages: ["Python"]
languagePcts: [90]
topics: ["bioinformatics", "dna", "ecg", "eeg", "large-language-models", "materials-science", "multimodal", "protein", "pytorch", "scientific-machine-learning"]
stars: 32
forks: 4
openIssues: 19
closedIssues: 8
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-11-06T07:33:57Z"
lastCommitAt: "2026-12-22T12:56:02Z"
lastReleaseAt: "2026-12-01T09:04:15Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "under_pressure"]
healthScore: 81
undervaluedScore: 39
maintainers: ["yuhangzang"]
openGraphImageUrl: "https://opengraph.githubassets.com/30bf3943bb0d5aeed6497040ce78005a3356df0aee70a96a886335ed0ef4ee4e/InternLM/Sage-SciPerception"
---

Sage-SciPerception standardizes the four orthogonal seams between scientific representations and language models:

| Seam | Interface | What it standardizes |
| --- | --- | --- |
| **1. Encoder** | `sage-training-data-v1` / `FeatureCache` | Variable-length states (`nodes`, `offsets`), discrete atom/spectrum columns (`modality.npy`), and scientific readouts (`side.npy`) |
| **2. Projector** | `sage-projector-v1` (`modeling_projector.py`) | Standalone `.safetensors` + `config.json` checkpoints portable across training and serving |
| **3. Backbone** | `ProjectorSession` / `prompt_embeds` | Non-invasive scientific embedding injection for vLLM `/v1/completions` and XTuner SFT |
| **4. Task / Verifier** | `EvalKit` (`EvalDataset`, `scip eval`) | Versioned holdout protocols, resumable `run_id` logs, and deterministic CPU scoring / RL rewards |
