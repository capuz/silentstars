---
repo: "canonical/myna"
name: "myna"
description: "Offline dictation, live captions and translation. Private, on-device speech on CPU, GPU or NPU."
readmeQualityOk: true
url: "https://github.com/canonical/myna"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [62, 26]
stars: 300
forks: 35
openIssues: 23
closedIssues: 35
watchers: 5
contributors: 28
recentReleases: 9
createdAt: "2026-06-05T08:23:37Z"
lastCommitAt: "2026-12-25T10:25:10Z"
lastReleaseAt: "2026-11-19T11:51:08Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "release_machine"]
healthScore: 88
undervaluedScore: 29
maintainers: ["quine00", "diogomilone"]
openGraphImageUrl: "https://opengraph.githubassets.com/288915c5fbdb550a826d248c4324ca461a03cc6c57c13e6a307353612592dcaf/canonical/myna"
discussionCount: 7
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
