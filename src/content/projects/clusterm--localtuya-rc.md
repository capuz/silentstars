---
repo: "ClusterM/localtuya_rc"
name: "localtuya_rc"
description: "Tuya universal remote control device Home Assistant integration"
readmeQualityOk: true
url: "https://github.com/ClusterM/localtuya_rc"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["home-assistant", "infrared", "remote-control", "smart-home", "tuya", "infrared-remote-control"]
stars: 125
forks: 30
openIssues: 6
closedIssues: 33
watchers: 5
contributors: 17
recentReleases: 2
createdAt: "2024-12-09T11:54:44Z"
lastCommitAt: "2026-12-29T08:06:31Z"
lastReleaseAt: "2026-12-16T04:04:08Z"
status: "thriving"
tags: ["funded"]
healthScore: 88
undervaluedScore: 44
maintainers: ["ClusterM", "slepp", "nikosavola"]
openGraphImageUrl: "https://opengraph.githubassets.com/22e73c16734b2299bc4d76cde784368bdece0b97d0b266f9bab9602befd5bf06/ClusterM/localtuya_rc"
fundingLinks: ["GITHUB:https://github.com/ClusterM", "CUSTOM:https://www.buymeacoffee.com/cluster", "CUSTOM:https://boosty.to/cluster"]
---

# LocalTuyaIR Remote Control integration for Home Assistant

Many users rely on the [LocalTuya](https://github.com/rospogrigio/localtuya) integration for Home Assistant to control Tuya-based devices locally, without relying on cloud services. However, this popular integration currently does not support IR remote controller emulators. As a result, those wishing to integrate Tuya’s Wi-Fi-based IR remote emulators into their smart home environment are left without a straightforward solution.

This integration addresses that gap. It provides full local control of Tuya Wi-Fi IR remote controllers within Home Assistant, entirely bypassing the Tuya cloud. By doing so, you gain:
* Local Control: No external cloud services required. All communication remains within your local network, improving reliability and responsiveness.
* Flexible IR Control: Seamlessly integrate Wi-Fi-based IR remote emulators from Tuya, enabling you to manage a wide range of IR-controlled devices—such as TVs, air conditioners, and audio systems—directly from Home Assistant.
