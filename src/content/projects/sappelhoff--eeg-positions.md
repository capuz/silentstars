---
repo: "sappelhoff/eeg_positions"
name: "eeg_positions"
description: "Compute and plot standard EEG electrode positions."
readmeQualityOk: true
url: "https://github.com/sappelhoff/eeg_positions"
homepage: "https://eeg-positions.readthedocs.io/en/latest/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["eeg", "science", "electrodes", "positions", "coordinates", "layout", "montage"]
stars: 82
forks: 17
openIssues: 0
closedIssues: 10
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2018-06-05T08:59:51Z"
lastCommitAt: "2026-12-22T20:22:45Z"
lastReleaseAt: "2024-12-11T10:33:05Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 86
undervaluedScore: 33
maintainers: ["sappelhoff", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/22cf15997771120fc111a380dbc2c1b3b37aaf8f1ae658c7d66a02e4b5d16212/sappelhoff/eeg_positions"
---

# eeg_positions

Compute and plot standard EEG electrode positions on a spherical head model.

Check out the [**Documentation**](https://eeg-positions.readthedocs.io/en/latest/) for more details.

## Quickstart

There are two common ways to use this repository:

1. Go to the `data/` directory and download the EEG electrode position files you need
   (see the corresponding [README](https://github.com/sappelhoff/eeg_positions/tree/main/data)).

1. Use `eeg_positions` as a Python package (install instructions below),
   and then obtain the EEG electrode positions through the `get_elec_coords` function.
   Check out the [examples](https://eeg-positions.readthedocs.io/en/latest/auto_examples/index.html)
   and [API documentation](https://eeg-positions.readthedocs.io/en/latest/api.html) for more details.

> **Note on MNE-Python integration:** The idealized spherical montages computed by this package (`spherical_1005`, `spherical_1010`, and `spherical_1020`) are shipped directly in [MNE-Python](https://mne.tools) via `mne.channels.make_standard_montage` (added in [mne-tools/mne-python#13903](https://github.com/mne-tools/mne-python/pull/13903)).
