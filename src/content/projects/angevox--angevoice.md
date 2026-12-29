---
repo: "AngeVox/AngeVoice"
name: "AngeVoice"
description: "Lightweight Chinese TTS system; generate speech from text, supports multiple models (Kokoro, MOSS, ZipVoice), WebSocket streaming, Web UI, Docker-ready."
readmeQualityOk: true
url: "https://github.com/AngeVox/AngeVoice"
homepage: "https://angehub.com/voice/"
language: "Python"
languages: ["Python"]
languagePcts: [82]
topics: ["kokoro-tts", "moss-tts-nano-100m", "tts", "tts-api", "zipvoice", "chinese-tts", "docker", "speech-synthesis", "streaming", "web-ui"]
stars: 25
forks: 3
openIssues: 0
closedIssues: 5
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-02-20T14:17:06Z"
lastCommitAt: "2026-12-29T14:34:04Z"
lastReleaseAt: "2026-05-09T06:59:51Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 96
undervaluedScore: 58
maintainers: ["AngeVox"]
openGraphImageUrl: "https://opengraph.githubassets.com/a32a0b596eea1f8c5cf57a06a06ef83d9d9c9f8e55dcf6a628a5fcbc0054213a/AngeVox/AngeVoice"
discussionCount: 0
---

# AngeVoice

> 面向 NAS、家用服务器和应用接入的自托管中文 TTS 服务。集成 Kokoro v1.1 Chinese、MOSS-TTS-Nano、ZipVoice、CosyVoice 3 和 Ming-Omni，提供 HTTP API、WebSocket 流式、Studio 与参考音色管理。

[English](https://github.com/AngeVox/AngeVoice/blob/HEAD/README_EN.md) | 中文 | [文档目录](https://github.com/AngeVox/AngeVoice/blob/HEAD/docs/README.md)

**第一次使用** · [Docker 安装](#安装与启动) · [飞牛 fnOS 安装](https://github.com/AngeVox/AngeVoice/blob/HEAD/docs/FNOS_FPK.md) · [连接小智](https://github.com/AngeVox/AngeVoice/blob/HEAD/xiaozhi/QUICKSTART.md) · [调用 API](#api-快速接入)

升级到 2.7.3 前，请查看 [发布说明](https://github.com/AngeVox/AngeVoice/blob/HEAD/docs/RELEASE_NOTES_2.7.3.md)。使用 NVIDIA 显卡时可查阅 [依赖版本与硬件兼容性](https://github.com/AngeVox/AngeVoice/blob/HEAD/docs/DEPENDENCY_SECURITY.md)。

## 安装与启动

先在 NAS 或服务器上运行 `docker compose version`。普通 Docker 部署需要 Docker Engine 和 Compose 插件。建议 **CPU 使用 Compose 2.24.1 或更新版，标准 GPU 和 Legacy GPU 使用 2.33.0 或更新版**。[检查模板兼容性](https://github.com/AngeVox/AngeVoice/blob/HEAD/docs/DEPLOYMENT_PROFILES.md#安装器更新与恢复)。飞牛用户直接用[安装向导](https://github.com/AngeVox/AngeVoice/blob/HEAD/docs/FNOS_FPK.md)。

想装稳定版，请从[最新发行页](https://github.com/AngeVox/AngeVoice/releases/latest)下载该版本的发行 ZIP。下面的在线安装和 Git 命令使用主分支；如果对应版本的镜像尚未发布，会拉取失败。
