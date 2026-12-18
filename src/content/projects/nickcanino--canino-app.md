---
repo: "NickCanino/CANino_app"
name: "CANino_app"
description: "Tool based on Python + Qt6 for transmission and monitoring of CAN traffic over PCAN-USB devices"
readmeQualityOk: true
url: "https://github.com/NickCanino/CANino_app"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2025-07-24T10:26:15Z"
lastCommitAt: "2026-12-18T09:30:26Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 78
undervaluedScore: 76
maintainers: ["NickCanino"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1025487774/234f3814-8f1f-496a-92b6-ec957e544378"
---

# CANino App

## Index

- [Introduction](#introduction)
  - [Supported Devices](#supported-devices)
- [Environment Setup and Usage](#environment-setup-and-usage)
  - [Requirements](#requirements)
  - [Installation](#installation)
  - [Building the Executable](#building-the-executable)
  - [Package Naming](#package-naming)
  - [Repo Structure](#repo-structure)
  - [Logs](#logs)
  - [Tests](#tests)
- [Quick Start](#quick-start)
  - [Transmitting CAN Traffic](#transmitting-can-traffic)
  - [Receiving CAN Traffic](#receiving-can-traffic)
  - [Bus Status](#bus-status)
- [Payloads](#payloads)
  - [Precedence](#precedence)
  - [Payload Scripts](#payload-scripts)
  - [Script Templates](#script-templates)
- [VAGILETTA: Arduino ECUs](#vagiletta-arduino-ecus)
- [Workspace Files](#workspace-files)
- [License](#license)

# Introduction

CANino App is a Windows desktop application (Python + Qt) to transmit, receive and inspect CAN and CAN FD traffic through a PEAK PCAN-USB adapter. It is built for automotive developers, testers and researchers. With it you can:
