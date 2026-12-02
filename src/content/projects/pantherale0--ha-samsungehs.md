---
repo: "pantherale0/ha-samsungehs"
name: "ha-samsungehs"
description: "A Home Assistant integration to connect Samsung climate devices via Samsung's NASA serial protocol"
readmeQualityOk: true
url: "https://github.com/pantherale0/ha-samsungehs"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["eco-home", "ehs", "hacs", "hacs-integration", "heat-pump", "home-assistant", "integration", "samsung", "samsung-nasa", "ehs-mono"]
stars: 10
forks: 3
openIssues: 2
closedIssues: 15
watchers: 0
contributors: 6
recentReleases: 5
createdAt: "2025-07-15T17:15:21Z"
lastCommitAt: "2026-12-01T23:53:31Z"
lastReleaseAt: "2026-10-26T20:46:25Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 87
undervaluedScore: 84
maintainers: ["pantherale0", "github-actions[bot]", "brian-kehoe"]
openGraphImageUrl: "https://opengraph.githubassets.com/f378c629ab73715f1513636ed517c243ab178dad39496e6c6dcd9bc4e3ae4fa4/pantherale0/ha-samsungehs"
---

# Samsung EHS Home Assistant Integration

> **⚠️ Stability Note**
>
> This integration is stable and ready for use. However, it may not cover all Samsung EHS device models and configurations. Some features or device compatibility may vary depending on your specific setup.
>
> **Technology Readiness Level**: TRL 7 (System prototype demonstration in operational environment)

## Overview

The Samsung EHS integration brings control and monitoring of Samsung Environmental Heat System (EHS) devices to Home Assistant. This integration communicates with Samsung heat pump and heat recovery ventilation systems using the NASА protocol over a local serial connection or a network serial bridge.

## Why does this exist?

I wanted a local-only solution without relying on Samsung's commercial modbus adapter or their cloud-based WiFi kit (which requires internet connectivity for monitoring and control).

While there are excellent existing projects in this space that have paved the way, I created this integration to address my specific requirements and use case:
