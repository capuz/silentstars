---
repo: "sagiegurari/run_script"
name: "run_script"
description: "Run shell scripts in rust."
readmeQualityOk: true
url: "https://github.com/sagiegurari/run_script"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["rust", "rust-library", "scripting", "shell-script", "bash-script"]
stars: 132
forks: 15
openIssues: 0
closedIssues: 15
watchers: 2
contributors: 9
recentReleases: 0
createdAt: "2017-11-03T13:33:31Z"
lastCommitAt: "2026-12-28T13:32:34Z"
lastReleaseAt: "2017-12-23T20:33:23Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 100
undervaluedScore: 29
maintainers: ["sagiegurari"]
openGraphImageUrl: "https://opengraph.githubassets.com/1557916c1f6d2560236836a5ab339b55699ea9efcf69b8deef61aa4ff28d6288/sagiegurari/run_script"
---

# run_script

> Run shell scripts in [rust](https://www.rust-lang.org/).

* [Overview](#overview)
* [Usage](#usage)
* [Installation](#installation)
* [API Documentation](https://sagiegurari.github.io/run_script/)
* [Contributing](https://github.com/sagiegurari/run_script/blob/HEAD/.github/CONTRIBUTING.md)
* [Release History](https://github.com/sagiegurari/run_script/blob/HEAD/CHANGELOG.md)
* [License](#license)

## Overview
This library enables to invoke shell scripts based on their content.<br>
While std::process::Command works great to execute standalone command, you need more manual code to take a script text and execute it.<br>
For this purpose, this library was created.

## Usage
Simply include the library and invoke the run/spawn function with the script text and run options:
