---
repo: "shenmin/cassotis-ime"
name: "cassotis-ime"
description: "Cassotis IME - a native Delphi/TSF Chinese Pinyin IME for Windows 10/11. Cassotis IME (言泉输入法) is an open-source native Chinese input method for Windows 10/11, built on Delphi/TSF. It supports full Pinyin, abbreviated Pinyin, seven double-Pinyin schemes, and mixed input with Wubi mode. It improves input quality with a local language model trained on corpora and neural reranking."
originalDescription: "Cassotis IME - a native Delphi/TSF Chinese Pinyin IME for Windows 10/11. 言泉输入法 —— 基于 Delphi/TSF 的 Windows 10/11 原生开源中文拼音输入法，支持全拼、简拼、七种双拼以及五笔混输模式，并通过语料训练的本地语言模型与神经重排提升输入质量。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/shenmin/cassotis-ime"
homepage: "https://www.yanquan.org"
language: "Pascal"
languages: ["Pascal"]
languagePcts: [99]
topics: ["chinese", "delphi", "ime", "lexicon", "pinyin", "double-pinyin", "input-method", "full-pinyin", "yanquan", "tsf"]
stars: 342
forks: 17
openIssues: 1
closedIssues: 38
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-02-16T07:09:08Z"
lastCommitAt: "2026-11-28T12:06:09Z"
lastReleaseAt: "2026-06-11T03:45:40Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 89
undervaluedScore: 33
maintainers: ["shenmin"]
openGraphImageUrl: "https://opengraph.githubassets.com/cd1af33af80e43a8a90d96296669704e85439e649c70e4d253050d0554215ba8/shenmin/cassotis-ime"
---

# Cassotis IME

**[Website: www.yanquan.org](https://www.yanquan.org)** | English | [简体中文](https://github.com/shenmin/cassotis-ime/blob/HEAD/README.zh-Hans.md) | [繁體中文](https://github.com/shenmin/cassotis-ime/blob/HEAD/README.zh-Hant.md) | [Linux version](https://github.com/shenmin/cassotis-ime-linux) | [macOS version](https://github.com/shenmin/cassotis-ime-mac)

Cassotis IME (言泉输入法) is an open-source Chinese Pinyin input method for Windows 10/11 that also supports Wubi mixed input. It is built primarily in Delphi on top of TSF (Text Services Framework). Candidate ranking, homophone correction, and completion run entirely on the local CPU, centered on a character-level language model trained by the project. There are no ads, bundled programs, or cloud telemetry—dictionaries, settings, and user-learning data remain strictly on the local machine.

Core design goals:
- maintain a reliable native TSF text service architecture,
- keep clear process boundaries (in-process TSF DLL + external host process + offline toolchain),
- unify long-sentence decoding, short-word disambiguation, and completions around one local language model and lightweight corpus-trained rankers.
