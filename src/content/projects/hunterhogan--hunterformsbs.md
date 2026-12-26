---
repo: "hunterhogan/hunterFormsBS"
name: "hunterFormsBS"
description: "Universal frequency-band splitter for music source separation: one interface for BSRoformer, MelBandRoformer, or any Band Split. RoPE, PoPE, HyperACE. Documentation, citations, and explanations. PyTorch; CUDA-accelerated."
readmeQualityOk: true
url: "https://github.com/hunterhogan/hunterFormsBS"
language: "Python"
languages: ["Python"]
languagePcts: [94]
topics: ["artificial-intelligence", "audio-source-separation", "bs-roformer", "machine-learning", "melbandroformer", "music-source-separation", "source-separation"]
stars: 14
forks: 1
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-05-07T04:17:23Z"
lastCommitAt: "2026-12-26T20:43:25Z"
lastReleaseAt: "2026-06-05T11:43:47Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 88
undervaluedScore: 53
maintainers: ["hunterhogan", "claude", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/598723f815d7baf9ded981a4dd04784c1f63b4c97b3ab0851f8d95ec017d04ad/hunterhogan/hunterFormsBS"
fundingLinks: ["GITHUB:https://github.com/hunterhogan", "PATREON:https://patreon.com/integrated", "CUSTOM:https://www.paypal.me/hunterhogan", "CUSTOM:https://hunterthinks.com/support", "LIBERAPAY:https://liberapay.com/HunterHogan", "KO_FI:https://ko-fi.com/hunterhogan", "BUY_ME_A_COFFEE:https://buymeacoffee.com/hunterhogan", "THANKS_DEV:https://thanks.dev/u/gh/hunterhogan"]
---

# hunterFormsBS

A flexible frequency-band splitter for music source separation, organized around a single separator family that can express BS-style, mel-style, and custom layouts.

Instead of treating BS-style and mel-band layouts as separate Python entry points, this package treats them as different band-layout configurations of one core design centered on `BandSplitRotator`.

The codebase is implemented in PyTorch, fully typed (`py.typed`), and designed for modular reuse so options such as PoPE, custom filter banks, and optional SageAttention acceleration can live on one aligned constructor surface.

## Quick fix: size mismatch when loading a checkpoint

If loading an older BS-style checkpoint or configuration raises a size-mismatch error, check `mask_estimator_depth` in the configuration.

Some earlier configuration files effectively used `mask_estimator_depth=1` even when stored as `2` because a later subtraction was applied. This package removes that subtraction, so the direct equivalent is:

- set `mask_estimator_depth=1`

Updating that value resolves the most common mismatch quickly.
