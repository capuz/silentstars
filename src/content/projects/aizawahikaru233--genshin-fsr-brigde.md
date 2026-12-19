---
repo: "AizawaHikaru233/genshin_fsr_brigde"
name: "genshin_fsr_brigde"
description: "This is a bridge plugin that maps the non-standard FSR2 interface of Genshin Impact to the standard FSR2 interface."
originalDescription: "这是一个把原神的非标准fsr2接口映射为标准fsr2接口的桥接插件"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/AizawaHikaru233/genshin_fsr_brigde"
language: "C++"
languages: ["C++"]
languagePcts: [87]
stars: 96
forks: 14
openIssues: 0
closedIssues: 16
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-07-14T10:47:49Z"
lastCommitAt: "2026-12-19T16:45:51Z"
lastReleaseAt: "2026-08-16T02:58:35Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 99
undervaluedScore: 34
maintainers: ["AizawaHikaru233", "dnjcgqz", "hyk19981206-666"]
openGraphImageUrl: "https://opengraph.githubassets.com/cc3991a85460a136a66e1d1a96e433376b58ffa9d6ffb1f887128543dd6c6d6b/AizawaHikaru233/genshin_fsr_brigde"
---

# Genshin FSR Bridge

A graphics plugin for the Genshin Impact Windows DX11 client. It independently hooks the game's native FSR2 calls and redirects them to AMD's FFX12 official SDK implementation for upscaling: on supported GPUs it directly provides FSR4/FSR3/FSR2, without relying on external plugins such as OptiScaler. On NVIDIA GPUs, you can also switch to the built-in NGX backend to output DLSS directly (also without OptiScaler). With OptiScaler integrated, it can further extend upscaling types such as XeSS and FSR4 INT8.

This repository also contains two subprojects, `AntiPlayerMosaic/` and `TextureLoader/`. The former is an independently built Genshin mosaic-fix and UID-hiding plugin. The latter is a 3DMigoto-compatible texture replacement and mod loader (supporting DDS and GDDS, which uses DirectStorage GPU decompression). For usage, see the README and NOTICE in each respective directory.

English documentation: [README_EN.md](https://github.com/AizawaHikaru233/genshin_fsr_brigde/blob/HEAD/README_EN.md)
