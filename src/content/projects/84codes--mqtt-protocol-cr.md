---
repo: "84codes/mqtt-protocol.cr"
name: "mqtt-protocol.cr"
description: "MQTT protocol for Crystal"
readmeQualityOk: true
url: "https://github.com/84codes/mqtt-protocol.cr"
language: "Crystal"
languages: ["Crystal"]
languagePcts: [100]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 11
contributors: 12
recentReleases: 0
createdAt: "2021-10-11T12:03:26Z"
lastCommitAt: "2026-12-28T13:31:50Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "community_watch"]
healthScore: 77
undervaluedScore: 36
maintainers: ["viktorerlingsson", "spuun", "kickster97"]
openGraphImageUrl: "https://opengraph.githubassets.com/a48a2e572076597a0741e3e92ce8ace19a2de239f997604e777cd990f5f09151/84codes/mqtt-protocol.cr"
---

# mqtt-protocol.cr

mqtt-protocol.cr is a MQTT 3.1.1 serialization library for Crystal

### Parts of [ MQTT specification Appendix B](http://docs.oasis-open.org/mqtt/mqtt/v3.1.1/os/mqtt-v3.1.1-os.html#_Toc398718134) that are covered

- [x] MQTT-1.5.3-1
  > The character data in a UTF-8 encoded
   string MUST be well-formed UTF-8 as defined by the Unicode specification [Unicode] and restated in RFC 3629 [RFC3629]. In particular this data MUST NOT include encodings of code points between U+D800 and U+DFFF. If a Server or Client receives a Control Packet containing ill-formed UTF-8 it MUST close the Network Connection.

  Covered in @1b2b523e by utilizing https://devdocs.io/crystal/api/1.1.1/string#valid_encoding?:Bool-instance-method

- [x] MQTT-1.5.3-2
  > A UTF-8 encoded string MUST NOT include an encoding of the null character U+0000. If a receiver (Server or Client) receives a Control Packet containing U+0000 it MUST close the Network Connection.

  Covered in @1b2b523e
