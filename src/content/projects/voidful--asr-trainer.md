---
repo: "voidful/asr-trainer"
name: "asr-trainer"
description: "one script for xls-r/xlsr/whisper fine-tuning"
readmeQualityOk: true
url: "https://github.com/voidful/asr-trainer"
language: "Python"
languages: ["Python"]
languagePcts: [88]
topics: ["xls-r"]
stars: 42
forks: 14
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2021-12-01T02:40:56Z"
lastCommitAt: "2026-12-26T20:38:49Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 90
undervaluedScore: 28
maintainers: ["voidful"]
openGraphImageUrl: "https://opengraph.githubassets.com/e23658916aa4e683034591716cc92d1fb894e9b9154b898f1a1ac2d2e9922c0a/voidful/asr-trainer"
---

# one script for xls-r/xlsr/whisper fine-tuning

script modify from https://huggingface.co/blog/fine-tune-xlsr-wav2vec2

- fix large memory usage during eval metric calculation
- add cer and wer for evaluation

## install requirement

`pip install -r requirements.txt`

## Common Voice (requires access to a compatible hosted dataset)

Replace `COMMON_VOICE_DATASET` with a dataset identifier available to your account.
```
python -m torch.distributed.launch --nproc_per_node=2 \
train.py \
--train_set COMMON_VOICE_DATASET \
--train_subset zh-TW \
--train_split train \
--test_split validation \
--tokenize_config voidful/wav2vec2-large-xlsr-53-tw-gpt \
--model_config facebook/wav2vec2-xls-r-300m \
--batch 10 \
--group_by_length \
--max_input_length_in_sec 20
```

```
python -m torch.distributed.launch --nproc_per_node=2 \
train.py \
--train_set COMMON_VOICE_DATASET \
--train_subset zh-TW \
--train_split train --test_split validation \
--model_config openai/whisper-base \
--batch 10 \
--group_by_length \
--max_input_length_in_sec 20
```
