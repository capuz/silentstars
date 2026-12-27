---
repo: "nerves-project/nerves_motd"
name: "nerves_motd"
description: "Message of the Day for Nerves devices"
readmeQualityOk: true
url: "https://github.com/nerves-project/nerves_motd"
language: "Elixir"
languages: ["Elixir"]
languagePcts: [94]
topics: ["nerves", "motd", "elixir"]
stars: 8
forks: 5
openIssues: 0
closedIssues: 12
watchers: 2
contributors: 11
recentReleases: 0
createdAt: "2021-09-02T14:33:11Z"
lastCommitAt: "2026-12-27T12:48:10Z"
lastReleaseAt: "2022-11-17T22:53:11Z"
status: "thriving"
tags: ["legacy_hero", "funded", "fork_magnet"]
healthScore: 95
undervaluedScore: 83
maintainers: ["dependabot[bot]", "jjcarstens", "fhunleth"]
openGraphImageUrl: "https://opengraph.githubassets.com/ecf3d9720c3d9ab9743ec5482ef476a121ce07294f3397092253c8f9dbd542cc/nerves-project/nerves_motd"
fundingLinks: ["OPEN_COLLECTIVE:https://opencollective.com/nerves-project"]
---

# nerves_motd

`nerves_motd` prints a ["message of the
day"](https://en.wikipedia.org/wiki/Motd_(Unix)) on Nerves devices.

## Usage

The primary function is `NervesMOTD.print()` which prints the base layout based
on the template below:

```
<LOGO>
<APP_NAME> <APP_VERSION> (<FW_UUID>) <PLATFORM> <TARGET>
  Serial       : <SERIAL_NUMBER>
  Uptime       : 18.296 seconds
  Clock        : 2023-05-18 00:05:20 JST <synchronization state>

  Firmware     : <VALIDITY> (<A|B>)      Applications : <N> started (<not started applications>)
  Memory usage : 74 MB (15%)             Part usage   : 210 MB (14%)
  Hostname     : <HOSTNAME>              Load average : 0.05 0.14 0.15

  <IFNAME>     : <IPV6>, <IPV4>
  <EXTRA_ROWS>
```

To have `NervesMOTD` print automatically when first accessing a device, add
`NervesMOTD.print()` to your `iex.exs` file (typically in
`rootfs_overlay/etc/iex.exs`)

### Customization

`NervesMOTD.print/1` supports a few options for customizing the base layout:
