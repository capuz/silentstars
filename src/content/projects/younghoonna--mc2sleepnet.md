---
repo: "younghoonNa/MC2SleepNet"
name: "MC2SleepNet"
description: "Automatic sleep stage classification (sleep staging) from single-channel EEG: weights trained on 13,092 nights of eight NSRR cohorts, browser demo, benchmark"
readmeQualityOk: true
url: "https://github.com/younghoonNa/MC2SleepNet"
homepage: "https://huggingface.co/spaces/younghoonNa0223/MC2SleepNet"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["deep-learning", "eeg", "polysomnography", "shhs", "sleep-staging", "edf", "hypnogram", "onnxruntime", "pretrained-models", "sleep-scoring"]
stars: 11
forks: 2
openIssues: 2
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 3
createdAt: "2024-01-11T13:16:30Z"
lastCommitAt: "2026-12-31T11:23:59Z"
lastReleaseAt: "2026-12-27T07:17:42Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 78
undervaluedScore: 44
maintainers: ["younghoonNa"]
openGraphImageUrl: "https://opengraph.githubassets.com/250576afe0390e197089e95bdfda586361868674b9eb1db9a7ffa351c15bfa99/younghoonNa/MC2SleepNet"
promoted: true
---

# MC2SleepNet

**Automatic sleep stage classification (sleep staging) from one EEG channel.** PyTorch code and trained weights for *MC2SleepNet: Multi-modal Cross-masking with Contrastive Learning for Sleep Stage Classification*, with scores on eight cohorts of the National Sleep Research Resource (NSRR).

- **One model trained on 13,092 nights of eight NSRR cohorts:** accuracy 80.9 to 90.1 %, macro-F1 70.7 to 82.8 % on 4,499 test nights.
- **SHHS visit 1:** accuracy 88.6 %, macro-F1 82.1 %, kappa 0.841 on 1,639 test nights, the same as in the paper.
- **New hospital, used as installed:** kappa 0.704 on the 151 nights of the open HMC database from one EEG channel. GSSC reaches 0.674, SleePyCo 0.658 and YASA 0.638 on the same channel ([table](#a-hospital-the-model-has-never-seen)).
- **[Try it in your browser](https://huggingface.co/spaces/younghoonNa0223/MC2SleepNet):** open an EDF file and get the hypnogram. Nothing to install, and the file stays on your computer.
- **`pip install mc2sleepnet`:** stages of a night with one command, without PyTorch.
- All preparation, splits and scoring are in this repository, so other models can be compared on the same nights.
