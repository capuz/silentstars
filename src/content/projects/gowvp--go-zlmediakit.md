---
repo: "gowvp/go-zlmediakit"
name: "go-zlmediakit"
description: "WebRTC/RTSP/RTMP/HTTP/HLS/HTTP-FLV/WebSocket-FLV/HTTP-TS/HTTP-fMP4/WebSocket-TS/WebSocket-fMP4/GB28181/SRT/STUN/TURN server and client framework based on Golang"
readmeQualityOk: true
url: "https://github.com/gowvp/go-zlmediakit"
language: "Go"
languages: ["Go"]
languagePcts: [81]
stars: 13
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2026-12-17T03:36:17Z"
lastCommitAt: "2026-12-25T10:55:14Z"
lastReleaseAt: "2026-12-25T10:14:07Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 49
maintainers: ["ixugo"]
openGraphImageUrl: "https://opengraph.githubassets.com/463f780ec2cd1e2a7796dd34220137c1f0435acc814c5787ea8a6796a87eb400/gowvp/go-zlmediakit"
---

# Go-ZLM：纯 Go 实现 · ZLMediaKit 接口一比一兼容 · 可作为库接入

## 项目简介

**Go-ZLM** 是纯 Go 实现的流媒体服务器 **MediaServer**，无需 C++ 运行库，可独立运行，也可作为 Go 库接入现有应用。已实现并验证的 HTTP API、Hook 回调、`config.ini`、命令行及流媒体协议，以 [ZLMediaKit](https://github.com/ZLMediaKit/ZLMediaKit) 的公开运行行为为基准，目标是接口和对外行为一比一兼容；具体范围与已知差异见 [CHANGELOG.md](https://github.com/gowvp/go-zlmediakit/blob/HEAD/CHANGELOG.md)。

## 正在使用的项目

- Owl（猫头鹰监控）：基于 GB28181 标准的开源视频监控平台，内置 Go-ZLM 作为流媒体服务。项目地址：<https://github.com/gowvp/owl>

## 支持平台

- Linux
- Windows
- macOS

## 快速开始

从 GitHub Releases 下载对应平台的 `MediaServer` 可执行文件；将仓库的 `conf/config.ini` 复制到部署目录，按实际环境调整监听端口、证书与 `api.secret`。

```bash
chmod +x ./MediaServer
./MediaServer -c ./config.ini
```

Windows 使用对应的 `.exe` 文件。若从源码构建，请在仓库根目录使用 `go build -o ./tmp/MediaServer ./cmd/MediaServer`（Windows 可使用 `./tmp/MediaServer.exe`），避免大小写不敏感文件系统上的同名包目录冲突。v0.1.0 GitHub Release 的 Linux ARM64 发布二进制经过裁剪调试符号及 UPX 压缩后为 **5.45 MiB**（不含配置和资源）；Linux AMD64 同样压缩，Windows AMD64 与 macOS ARM64 仅在链接时裁剪调试符号，不做 UPX 压缩。

## Go 进程内调用

在应用中导入 `github.com/gowvp/go-zlmediakit/mediaserver` 即可把媒体服务编进宿主二进制；无需运行 MediaServer 子进程。以下写法不修改宿主的日志、工作目录或信号处理，服务日志通过标准库 `slog` 输出。
