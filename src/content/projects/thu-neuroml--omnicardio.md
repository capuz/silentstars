---
repo: "THU-NeuroML/OmniCardio"
name: "OmniCardio"
description: "A scalable autoregressive foundation model for versatile cardiovascular signal generation."
readmeQualityOk: true
url: "https://github.com/THU-NeuroML/OmniCardio"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-13T03:00:14Z"
lastCommitAt: "2026-12-16T14:45:14Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 79
undervaluedScore: 11
maintainers: ["FOLDF1SH"]
openGraphImageUrl: "https://opengraph.githubassets.com/feea301dab44007478da3ee42d9a79704dc33035a4c7ff3f2e53b51d40e18d2b/THU-NeuroML/OmniCardio"
---

## Highlights

OmniCardio generates electrocardiograms (ECG), arterial blood pressure (ABP) and photoplethysmograms (PPG) at 125 Hz. It can remove noise, fill gaps and translate between signals. Fine-tuned variants extend recordings or generate eleven ECG leads from Lead II. We trained OmniCardio-Large on **8,424 hours** of PulseDB-MIMIC recordings.

[CardioCodec](https://github.com/THU-NeuroML/OmniCardio/blob/HEAD/omnicardio/cardiocodec) compresses a 10-second waveform from **1,250 samples to 125 tokens**. All three signals share a vocabulary of 64 codes. [CardioLM](https://github.com/THU-NeuroML/OmniCardio/blob/HEAD/omnicardio/cardiolm) predicts the target tokens one at a time, and CardioCodec turns them back into a waveform.
