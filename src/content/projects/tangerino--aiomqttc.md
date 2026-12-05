---
repo: "Tangerino/aiomqttc"
name: "aiomqttc"
description: "Async MQTT client for CPython and MicroPython with asyncio support."
readmeQualityOk: true
url: "https://github.com/Tangerino/aiomqttc"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["async-python", "asyncio", "embedded", "embedded-systems", "esp32", "event-driven", "iot", "micropython", "mqtt", "mqtt-client"]
stars: 21
forks: 1
openIssues: 0
closedIssues: 10
watchers: 1
contributors: 1
recentReleases: 2
createdAt: "2025-05-15T14:07:15Z"
lastCommitAt: "2026-12-05T19:39:35Z"
lastReleaseAt: "2026-12-05T19:33:48Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 60
maintainers: ["Tangerino"]
openGraphImageUrl: "https://opengraph.githubassets.com/39a12f1a818f65a0bacfc9e9077f64497620c80084d3743c8732f59448706a0c/Tangerino/aiomqttc"
discussionCount: 1
---

# aiomqttc - Asynchronous MQTT Client

An asynchronous MQTT client implementation compatible with both standard Python and MicroPython environments,
particularly optimized for ESP32 platforms.

Tested with version 1.2.1:

| Runtime | Unit tests | MQTT conformance and interoperability |
|---|---|---|
| CPython 3.13 | yes | yes |
| MicroPython 1.29.0, unix port | yes | yes |
| MicroPython 1.29.0, ESP32-P4 over Wi-Fi | yes | yes |

Earlier code was also run on an ESP32-P4 with MicroPython 1.27.0 and on
the unix port of MicroPython 1.26.0. See [CONFORMANCE.md](https://github.com/Tangerino/aiomqttc/blob/HEAD/CONFORMANCE.md) for
the conformance matrix.

## Features

- Fully asynchronous operation using Python's `asyncio`
- Support for both CPython and MicroPython runtimes
- Automatic reconnection with configurable backoff strategy
- QoS 0 and QoS 1 message support
- SSL/TLS connection support
- Topic subscription and message callback handling
- Keep-alive and ping management
- Clean connection termination

## Development Setup

This project uses [`pre-commit`](https://pre-commit.com/) to enforce code quality using [Ruff](https://docs.astral.sh/ruff/).

Install it once:
