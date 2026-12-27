---
repo: "BingyanStudio/robofarm"
name: "robofarm"
description: "A coding game where you program a farming drone via Typescript"
originalDescription: "A coding game where you program a farming drone via Typescript"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/BingyanStudio/robofarm"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [88]
stars: 15
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 19
recentReleases: 0
createdAt: "2026-08-17T15:24:35Z"
lastCommitAt: "2026-12-27T15:41:29Z"
lastReleaseAt: "2026-08-19T12:55:10Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 64
undervaluedScore: 40
maintainers: ["Hamster5295"]
openGraphImageUrl: "https://opengraph.githubassets.com/c8006cf0934ce3cbc42179408cc8f3c6a603a01e2068f817c6eac5af45aca7d6/BingyanStudio/robofarm"
---

## Table of Contents

- [Introduction](#简介)
- [Core Gameplay](#核心玩法)
- [Architecture](#架构)
- [Requirements](#环境要求)
- [Quick Start](#快速开始)
- [Common Commands](#常用命令)
- [Production Deployment](#生产部署)
- [API Reference](#api-参考)
- [Environment Variables](#环境变量)
- [Player Program Constraints](#玩家程序约束)
- [Design Documents](#设计文档)

## Introduction

`RoboFarm` is a farm management game centered on **player programming**.  

You write `Typescript` to control agricultural drones. Within a limited field and number of turns, you plant crops strategically and use the layout of crops and their special properties to maximize profit.

You can see a quick index of drone operations and crops in the ***right sidebar*** of the game. The full gameplay guide, API, and backend interface documentation are on the "Documentation" page in the menu (`#/manual`).

The game also provides all **MCP** features and a **backend API**, allowing rapid iteration of farming strategies through Agents or automated programs.

## Core Gameplay

The game has two built-in modes:
