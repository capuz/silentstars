---
repo: "minorun365/handy-translator"
name: "handy-translator"
description: "An iPhone-only app that provides Japanese subtitles and a summary of English lectures."
originalDescription: "英語の講演を、iPhone単体で日本語の字幕と要約にするアプリ"
descriptionLang: "ja"
readmeQualityOk: true
url: "https://github.com/minorun365/handy-translator"
language: "Swift"
languages: ["Swift"]
languagePcts: [89]
topics: ["amazon-bedrock", "ios", "speech-recognition", "swiftui", "translation"]
stars: 9
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-13T16:21:51Z"
lastCommitAt: "2026-12-29T08:06:26Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 72
undervaluedScore: 15
maintainers: ["minorun365"]
openGraphImageUrl: "https://opengraph.githubassets.com/bc0082f24989045dd140df53f6f2a6b441deb35351ad3e1fa3f2043515cfd2e8/minorun365/handy-translator"
---

# 通訳くん

An iOS app that listens to English lectures and conversations on iPhone alone, and shows Japanese subtitles plus a summary of the last 5 minutes. Speech recognition and instant translation are processed on the device. Amazon Bedrock's Claude is used for re-translation and summarization. The only data sent off the device is the confirmed English text.

This is the iPhone version of the Mac meeting transcription app [文字起こしちゃん](https://github.com/minorun365/live-dictation).

## Requirements

It runs on iPhones with iOS 26.4 or later. Amazon Bedrock API keys are used for re-translation and summarization. When no key is available or the connection is lost, summarization is done on-device with Apple Intelligence.

## Installation

Install it on your own iPhone from Xcode. If you give the repository URL to an AI agent such as Claude Code or Codex and ask it to "install it on my iPhone," the agent will set it up by following the steps below. Doing it yourself follows the same steps.
