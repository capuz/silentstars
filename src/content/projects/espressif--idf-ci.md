---
repo: "espressif/idf-ci"
name: "idf-ci"
description: "A tool designed to streamline the CI/CD of ESP-IDF projects, with support for both GitLab CI/CD and GitHub Actions."
readmeQualityOk: true
url: "https://github.com/espressif/idf-ci"
homepage: "https://docs.espressif.com/projects/idf-ci/en/latest/"
language: "Python"
languages: ["Python"]
languagePcts: [92]
stars: 16
forks: 5
openIssues: 1
closedIssues: 3
watchers: 4
contributors: 18
recentReleases: 0
createdAt: "2025-01-06T13:01:33Z"
lastCommitAt: "2026-12-29T14:37:10Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 93
undervaluedScore: 69
maintainers: ["hfudev", "achxkloel", "pre-commit-ci[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/92ad7ed823ddaff99ed670fce139fb4f99b726ce7b6a2b6834a051b50f1f44a9/espressif/idf-ci"
discussionCount: 0
---

# idf-ci

A tool designed to streamline CI/CD for ESP-IDF projects, with support for both GitLab CI/CD and GitHub Actions.

## Installation

```bash
pip install -U idf-ci
```

To run tests with esp-emu, install `idf-ci[espemu]` (Python 3.10+ and esptool 5). It is no longer installed by default.

Root-relative JUnit `app_path` is optional and requires `pytest-embedded` 2.10.1 or later. To enable it in `pytest.ini`, set `junit_path_relative_to_root = true` on 2.11 or later, or `junit_app_path_relative_to_root = true` on 2.10.1–2.10.x. If an existing `pytest.ini` enables either option and you use `pytest-embedded` 1.x, remove that line.

## Key Features

- **Sensible Defaults**

  Easy setup with default settings for [idf-build-apps](https://github.com/espressif/idf-build-apps) and [pytest-embedded](https://github.com/espressif/pytest-embedded).

- **Build Management**

  Build ESP-IDF apps for multiple targets (ESP32, ESP32-S2, ESP32-C3, etc.) with parallel builds and smart filtering based on changed files or test needs.

- **Test Management**

  Run `pytest` with ESP-IDF configs, including target-specific test discovery and marker filtering.

- **GitLab CI/CD Integration**
