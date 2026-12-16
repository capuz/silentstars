---
repo: "BartSte/fzf-help"
name: "fzf-help"
description: "Use fzf to select command line options from `--help`"
readmeQualityOk: true
url: "https://github.com/BartSte/fzf-help"
language: "Shell"
languages: ["Shell"]
languagePcts: [100]
topics: ["ag", "fuzzy-search", "fzf", "fzf-plugin", "fzf-scripts", "help", "zsh", "zsh-plugin", "bash", "fish"]
stars: 62
forks: 8
openIssues: 2
closedIssues: 28
watchers: 2
contributors: 5
recentReleases: 0
createdAt: "2023-06-25T09:29:44Z"
lastCommitAt: "2026-12-16T14:42:32Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 89
undervaluedScore: 32
maintainers: ["BartSte"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/658274689/6281e308-85ab-45b7-81b4-e1dd23fbd978"
---

# README

## Contents

- [Introduction](#introduction)
- [Supported platforms](#supported-platforms)
- [Dependencies](#dependencies)
- [Installation](#installation)
  - [Manual as root](#manual-as-root)
  - [Manual as user](#manual-as-user)
  - [With package manager](#with-package-manager)
- [Usage](#usage)
  - [Default option support](#default-option-support)
- [Configuration](#configuration)
- [Development notes](#development-notes)
  - [Default option extractor](#default-option-extractor)
  - [Help-message cache](#help-message-cache)
- [Tests](#tests)
- [Release process](#release-process)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)
- [License](#license)

## Introduction

`fzf-help` is an `fzf` extension that allows you to select command line options
of a given command. The options are retrieved from the command its `--help`
documentation, which is displayed in a preview window. Zsh, bash, and fish are
supported.

## Supported platforms

Linux is the only tested platform.

On macOS, GNU `grep` must be available as `ggrep` or `grep`.

The project does not claim support for other platforms.
