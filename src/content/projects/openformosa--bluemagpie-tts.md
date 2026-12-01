---
repo: "OpenFormosa/BlueMagpie-TTS"
name: "BlueMagpie-TTS"
description: "Open-source, Taiwanese-accented text-to-speech for mixed Chinese–English code-switching. Open Taiwanese-accent, Chinese–English code-switching text-to-speech."
originalDescription: "台灣口音、中英夾雜的開源語音合成。Open Taiwanese-accent, Chinese–English code-switching text-to-speech."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/OpenFormosa/BlueMagpie-TTS"
homepage: "https://openformosa.com/models/"
language: "Python"
languages: ["Python"]
languagePcts: [98]
topics: ["code-switching", "mandarin", "openformosa", "taiwan", "taiwanese", "text-to-speech", "traditional-chinese", "tts"]
stars: 148
forks: 15
openIssues: 3
closedIssues: 0
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-06-22T23:23:25Z"
lastCommitAt: "2026-12-01T11:57:45Z"
status: "thriving"
tags: []
healthScore: 67
undervaluedScore: 7
maintainers: ["voidful", "dsif2012"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1277464146/a8bd35ad-7237-4f23-8bfb-032050260223"
---

# BlueMagpie-TTS

BlueMagpie-TTS is an open-source text-to-speech model for Taiwanese Mandarin and sentences that mix Chinese and English. It outputs 48 kHz speech. On the same internal test set, its character error rate is 7.44%, compared with 11.45% for the reference baseline system.

## Why this project

People in Taiwan often mix Chinese and English in one sentence, for example "這個 feature 明天上線" ("this feature goes live tomorrow"). Many speech synthesis models mispronounce the English or pause unnaturally on such sentences, so users have to rewrite the sentence entirely in Chinese first.

BlueMagpie-TTS handles these sentences directly. You can input the text as written and it will read it correctly. When synthesizing with the bundled speaker embedding, the number of mispronounced characters per 100 drops from about 11 to 7.

The full project name is OpenFormosa Blue Magpie TTS, named after the Taiwan blue magpie (*Urocissa caerulea*). The blue magpie's call is loud and easy to recognize, which fits the goal of turning text into sound.
