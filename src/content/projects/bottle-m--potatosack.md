---
repo: "Bottle-M/PotatoSack"
name: "PotatoSack"
description: "Incremental data backup plugin for my Minecraft server, with streaming uploads and virtually no extra disk space required during backup. Chunk-level incremental backup is supported."
readmeQualityOk: true
url: "https://github.com/Bottle-M/PotatoSack"
homepage: "https://potatosack.imbottle.com/"
language: "Java"
languages: ["Java"]
languagePcts: [100]
topics: ["bukkit", "bukkit-plugin", "minecraft-plugin", "paper-plugin", "spigot", "spigot-plugin", "minecraft", "backup", "minecraft-backup", "minecraft-server-backup"]
stars: 11
forks: 1
openIssues: 0
closedIssues: 3
watchers: 1
contributors: 1
recentReleases: 2
createdAt: "2023-04-02T14:28:41Z"
lastCommitAt: "2026-12-14T09:41:07Z"
lastReleaseAt: "2026-09-29T07:31:53Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 91
undervaluedScore: 75
maintainers: ["SomeBottle"]
openGraphImageUrl: "https://opengraph.githubassets.com/e3d04416b61abab9ecf76a9d3b40bc30ecf626f599f91ef3b4fac810ee04f43c/Bottle-M/PotatoSack"
---

# PotatoSack

  

_Take it easy, my old friend, this sack of potatoes is much easier to carry than Aunt Susan's marble statue!_

Lang: [中文简体](https://github.com/Bottle-M/PotatoSack/blob/HEAD/README.zh-CN.md) | English 

## What's this?

This is a simple backup plugin originally written for my Minecraft server to back up **data in specified directories**. It supports **incremental/full backup mechanism**, and incremental backup supports **chunk-level granularity**.

Backed-up archives are not stored locally, but are uploaded to cloud storage services like **OneDrive**, **Dropbox** and **S3 / S3-compatible object storage**.  

* Supported Minecraft Versions: **1.19+**  

* ✨ This plugin can compress and upload files **with little** local disk space usage, thus is suitable for scenarios where the service provider has imposed a limit on disk space. See the [Concepts](#concepts) for more details.

> Currently, the plugin supports OneDrive (**non-21Vianet version**), Dropbox, and AWS S3 / S3-compatible services (MinIO, Cloudflare R2, Wasabi, QCloud COS, etc.).
