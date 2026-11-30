---
repo: "mne-rt-org/mne-rt"
name: "mne-rt"
description: "Real-time M/EEG signal processing"
readmeQualityOk: true
url: "https://github.com/mne-rt-org/mne-rt"
homepage: "https://mne-rt-org.github.io/mne-rt/"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["eeg", "meg", "neurofeedback", "neuroscience", "real-time", "bci", "brain-computer-interface", "signal-processing"]
stars: 28
forks: 6
openIssues: 3
closedIssues: 6
watchers: 4
contributors: 9
recentReleases: 3
createdAt: "2024-05-10T14:10:10Z"
lastCommitAt: "2026-11-30T12:41:19Z"
lastReleaseAt: "2026-11-26T11:46:04Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 92
undervaluedScore: 66
maintainers: ["payamsash", "dependabot[bot]", "neurotuning-personal"]
openGraphImageUrl: "https://opengraph.githubassets.com/ab4f84057c24f1f092fdeb51ff94b59217e723a71c4081220f198a8be3c0d342/mne-rt-org/mne-rt"
---

---

**MNE-RT** is a Python framework for closed-loop **neurofeedback, BCI and
real-time monitoring** with M/EEG. Built on [MNE-Python](https://mne.tools),
[MNE-LSL](https://mne.tools/mne-lsl) and
[MNE-Connectivity](https://mne.tools/mne-connectivity), it covers the whole loop
in one API: acquisition, online artifact correction, neural features in sensor
and source space, adaptive feedback, live displays and BIDS-compatible saving.

| | |
|---|---|
| **22 neural feature modalities** | band power, ERD/ERS, laterality, Hjorth, microstates, CFC, connectivity, graph Laplacian, … in sensor and source space |
| **10 adaptive protocols** | z-score, threshold, percentile, staircase, operant, RL, sham, multi-band, cross-session transfer |
| **5 online artifact correctors** | ASR, adaptive LMS, GEDAI, ORICA, real-time Maxwell/SSS (MEG) |
| **10 live viewers** | raw, NF signal, epochs, topomap, 3-D brain, butterfly, ERP comparison, ERP sensor grid, TFR, connectivity |
| **Feedback output** | OSC (Max/MSP, SuperCollider) and LSL (PsychoPy, OpenViBE, BCI2000) |
| **No hardware needed** | a mock mode replays a recording through LSL, for the whole pipeline |
