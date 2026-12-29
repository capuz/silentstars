---
repo: "gahingwoo/wddm-mali"
name: "wddm-mali"
description: "Generic Windows on Arm graphics driver for Rockchip RK3588, RK3576 and RK3566 boards (Mali-G610, Mali-G52): installs on any of them that starts Windows and whose UEFI firmware offers the GPU. WDDM, Direct3D 11 and OpenGL through Mesa Panfrost"
readmeQualityOk: true
url: "https://github.com/gahingwoo/wddm-mali"
language: "C"
languages: ["C"]
languagePcts: [82]
topics: ["direct3d", "gpu-driver", "mali", "mesa", "panfrost", "rk3576", "wddm", "windows-on-arm", "mali-g610", "rk3566"]
stars: 18
forks: 12
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2026-10-01T08:43:36Z"
lastCommitAt: "2026-12-29T22:51:24Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 90
undervaluedScore: 46
maintainers: ["gahingwoo"]
openGraphImageUrl: "https://opengraph.githubassets.com/76363159ac5f6dd2141b9fb0e81711ac923c0d8b9f377784fbae8a6121cfc448/gahingwoo/wddm-mali"
---

# wddm-mali

English | [简体中文](https://github.com/gahingwoo/wddm-mali/blob/HEAD/README.zh-CN.md)

A generic Windows graphics driver for boards with a Rockchip RK3588, RK3576 or
RK3566. It is made for the chip, not for one board: if your board starts
Windows on Arm and its UEFI firmware offers the GPU to Windows, you can install
it. It supports the Mali-G610 of the RK3588 and the Mali-G52 of the RK3576 and
RK3566, draws the desktop, 3D and browsers on the GPU and drives the screens.

## Use it

The driver comes with [woa-rockchip](https://github.com/gahingwoo/woa-rockchip),
in one package with all other drivers of your board. Its pages are for you:
