---
repo: "unhuman-io/obot"
name: "obot"
description: "An open source robot project"
readmeQualityOk: true
url: "https://github.com/unhuman-io/obot"
language: "Shell"
languages: ["Shell"]
languagePcts: [95]
stars: 14
forks: 1
openIssues: 4
closedIssues: 0
watchers: 2
contributors: 6
recentReleases: 0
createdAt: "2020-01-09T17:06:21Z"
lastCommitAt: "2026-11-30T19:30:30Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 55
undervaluedScore: 26
maintainers: ["vedant-ranade", "leemagnusson"]
openGraphImageUrl: "https://opengraph.githubassets.com/44edd4a7c8023dfa506eae3f5620dbaefc5bc020a6d4aec56052d1ef4e93ba17/unhuman-io/obot"
---

# OBOT

The open source robot project. See the wiki for a project description: https://github.com/unhuman-io/obot/wiki

# Host PC software

Obot is designed to run on linux both on small computers like the Nvidia 
Jetson Nano and the Raspberry pi, or larger computers like laptops. A debian 
based linux distrubution is assumed, but Obot can be run on other linux 
distributions as well. Some subcomponents are necessary in order to run 
hardware. They can be built from source or installed from binaries using the 
method described below.

Install linux kernel headers appropriate for your installation. For example:
```shell
sudo apt install -y linux-headers-$(uname -r)
```
or:
```shell
sudo apt install -y raspberrypi-kernel-headers
```
then:
```shell
sudo apt install -y curl
curl https://raw.githubusercontent.com/unhuman-io/obot/main/install-obot.sh > install-obot.sh
chmod +x install-obot.sh
./install-obot.sh
```

then to later update
```shell
update-obot
```

optional:Creating Python stubgen for motor-realtime:

```shell
PYSTUBGEN=1 update-obot
```

# Source

Software requirements include installing ros.
