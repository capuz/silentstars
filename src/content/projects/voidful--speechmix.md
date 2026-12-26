---
repo: "voidful/SpeechMix"
name: "SpeechMix"
description: "Explore different way to mix speech model(wav2vec2, hubert) and nlp model(BART,T5,GPT) together"
readmeQualityOk: true
url: "https://github.com/voidful/SpeechMix"
language: "Python"
languages: ["Python"]
languagePcts: [97]
stars: 47
forks: 10
openIssues: 1
closedIssues: 1
watchers: 3
contributors: 3
recentReleases: 0
createdAt: "2021-10-29T15:35:41Z"
lastCommitAt: "2026-12-26T20:38:45Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 82
undervaluedScore: 26
maintainers: ["voidful"]
openGraphImageUrl: "https://opengraph.githubassets.com/f23b47c99351e224d3b826b77340f1c8e6abbabc57e87041654af67329238101/voidful/SpeechMix"
---

# SpeechMix

Explore different way to mix speech model(wav2vec2, hubert) and nlp model(BART,T5,GPT) together.   

Implementation of:   
[Large-Scale Self- and Semi-Supervised Learning for Speech Translation](https://arxiv.org/abs/2104.06678) - ACL2021   
[Multilingual Speech Translation with Efficient Finetuning of Pretrained Models](https://arxiv.org/abs/2010.12829) - ACL2021   
[Lightweight Adapter Tuning for Multilingual Speech Translation](https://arxiv.org/abs/2106.01463) - Interspeech 2021   
[Improving Speech Translation by Understanding and Learning from the Auxiliary Text Translation Task](https://arxiv.org/abs/2107.05782) - ACL2021   
[A General Multi-Task Learning Framework to Leverage Text Data for Speech to Text Tasks](https://arxiv.org/abs/2010.11338) - ICASSP 2021   

## Installation

### pip install

```bash
pip install speechmix
```

### Build from source

git clone and cd into this project.

```shell
pip install -e .
```

## Try a pair of recordings offline

From the repository root, decode the two eSpeak examples and preview the split.
Only the audio dependencies are needed for this check.
