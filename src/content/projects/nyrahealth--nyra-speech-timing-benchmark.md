---
repo: "nyrahealth/nyra_speech_timing_benchmark"
name: "nyra_speech_timing_benchmark"
description: "Benchmark of word-level timestamp accuracy and speed for forced aligners, ASR models and hosted speech APIs"
readmeQualityOk: true
url: "https://github.com/nyrahealth/nyra_speech_timing_benchmark"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["alignment", "asr", "benchmark", "forced-alignment", "leaderboard", "noise-robustness", "speech", "speech-recognition", "stuttering", "word-timestamps"]
stars: 23
forks: 3
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 6
recentReleases: 0
createdAt: "2026-06-09T15:50:26Z"
lastCommitAt: "2026-12-07T14:02:48Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 98
undervaluedScore: 43
maintainers: ["LaurinmyReha", "weiwchu", "Ryu1845"]
openGraphImageUrl: "https://opengraph.githubassets.com/1f766fbd935ab0b71466baf571752f68339a3e906435bcd59d350f47f4d90d75/nyrahealth/nyra_speech_timing_benchmark"
---

30 forced aligners, ASR models and hosted speech APIs, scored against hand-labelled word times.

> **Most hosted speech APIs time fewer than half of the words to within 50 ms. The best forced aligners reach 90%.**
> Word timestamps drive subtitles, audio editing, dubbing and speech therapy tools, yet they are
> rarely measured. This benchmark measures them on conversational speech (Buckeye), stuttered
> speech (FluencyBank) and read speech under noise (TIMIT), and also how fast each system runs.

### Top systems

The five best forced aligners and the five best ASR systems on Buckeye (best configuration of
each); the chart above shows all of them. **MAE** is the mean absolute error of word start and
end times, **Acc@50ms** the share of words whose start and end are both within 50 ms of the
hand-labelled reference.

**Why two rankings.** A forced aligner is given the transcript and only has to place the words
in time. An ASR system has to recognise the words first and is timed on the words it got right
(**word recall**). The two solve different tasks, so each has its own table.
