---
repo: "canonical/myna"
name: "myna"
description: "Myna is a lightweight speech-to-text application for Ubuntu Desktop."
readmeQualityOk: true
url: "https://github.com/canonical/myna"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [65, 26]
stars: 271
forks: 31
openIssues: 21
closedIssues: 33
watchers: 6
contributors: 25
recentReleases: 9
createdAt: "2026-06-05T08:23:37Z"
lastCommitAt: "2026-12-07T12:30:47Z"
lastReleaseAt: "2026-11-19T11:51:08Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "release_machine"]
healthScore: 89
undervaluedScore: 29
maintainers: ["quine00", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/1405fc983362d647f454446ef8ef6cb86b69c0dd27797c4b56074f884583f224/canonical/myna"
discussionCount: 6
---

Myna 

> **Warning**
>
> Myna and several of its features are in heavy development. We are actively
> refining our core concepts, protocols, and specifications, and will likely
> introduce major breaking changes prior to a stable release. Early testing
> and feedback is highly appreciated!

Offline speech-to-text for Ubuntu Desktop. Press a key, speak, and the
transcript is injected into the focused application. Nothing leaves the
machine: inference runs in strictly confined local models deployed as snaps.

The project is named for the [Myna](https://en.wikipedia.org/wiki/Myna), a
bird that listens to and reproduces human speech with striking clarity.

## Install

There's a GUI installer intended for end-users. It's available in a PPA,

```
# TODO: publish to the Ubuntu archive when stable
sudo add-apt-repository ppa:canonical-desktop-team/myna
sudo apt install myna-config
```

Then open Myna Settings: it installs the models and the desktop pieces Myna
needs, and binds the dictation key.

To build the latest **package** locally, run `make build-deb` followed by `sudo apt install ./target/deb/*/myna-config_*.deb`.

To build the latest **binary** locally,
