---
repo: "voxpupuli/vx-cadno"
name: "vx-cadno"
description: "A Drop-In Replacement for the OpenVox CA, Built to Scale"
readmeQualityOk: true
url: "https://github.com/voxpupuli/vx-cadno"
language: "Go"
languages: ["Go"]
languagePcts: [91]
stars: 8
forks: 3
openIssues: 72
closedIssues: 208
watchers: 1
contributors: 17
recentReleases: 2
createdAt: "2026-02-20T02:31:09Z"
lastCommitAt: "2026-12-26T12:03:16Z"
lastReleaseAt: "2026-12-01T16:08:03Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "funded"]
healthScore: 95
undervaluedScore: 72
maintainers: ["bootc", "renovate[bot]", "trevor-vaughan"]
openGraphImageUrl: "https://opengraph.githubassets.com/030f58c0866f51b585ba173977e658660921a37a3b11ba5dc9c33b4815e792f9/voxpupuli/vx-cadno"
fundingLinks: ["GITHUB:https://github.com/voxpupuli", "OPEN_COLLECTIVE:https://opencollective.com/vox-pupuli"]
discussionCount: 1
---

# vx-cadno

**Status:** beta; help is offered on a best-effort basis. To work on vx-cadno
rather than run it, see
[`CONTRIBUTING.md`](https://github.com/voxpupuli/vx-cadno/blob/main/CONTRIBUTING.md).

**vx-cadno** is a drop-in replacement for the certificate authority built into
[OpenVox Server](https://voxpupuli.org/openvox/) (and its upstream, Puppet
Server), written in Go. It issues and revokes the X.509 certificates that
OpenVox and Puppet agents and servers use to authenticate to each other. It
speaks the HTTP API that OpenVox and Puppet agents, `puppetserver ca` and
`puppet ssl` already use. It reads and writes a certificate store compatible
with the existing Puppet CA directory layout, so it can start on OpenVox
Server's own CA directory as it stands. Agents keep
their certificates; whether they need `ca_server` changed depends on where
vx-cadno runs (see [agent
configuration](https://github.com/voxpupuli/vx-cadno/blob/HEAD/docs/migrating-from-puppet-server/differences.md#agent-configuration)).
