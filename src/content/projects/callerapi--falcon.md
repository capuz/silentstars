---
repo: "CallerAPI/Falcon"
name: "Falcon"
description: "Falcon is an open-source SIP risk engine that runs next to your switch. Verifies STIR/SHAKEN and names the signer, scores every INVITE, and blocks robocalls and fraud by number, IP, or signer SPC. One binary, local data, no call-path latency. By CallerAPI"
readmeQualityOk: true
url: "https://github.com/CallerAPI/Falcon"
homepage: "https://callerapi.com/robocall-mitigation-software"
language: "Go"
languages: ["Go"]
languagePcts: [89]
topics: ["asterisk", "freeswitch", "golang", "kamailio", "robocall", "sip", "spam-detection", "stir-shaken", "telecom", "voip"]
stars: 15
forks: 4
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 5
createdAt: "2026-09-20T09:07:40Z"
lastCommitAt: "2026-12-28T13:53:29Z"
lastReleaseAt: "2026-09-30T00:01:57Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 78
undervaluedScore: 53
maintainers: ["dimondevceo"]
openGraphImageUrl: "https://opengraph.githubassets.com/6ac98fefca7cf58953a86e8bd2502696efe980533fb947fac5cfffbda241eb8d/CallerAPI/Falcon"
---

# CallerAPI Falcon

Falcon is a SIP risk engine that runs next to your switch. It reads each
INVITE, verifies STIR/SHAKEN, names the provider behind the source IP, applies
your allow and deny rules, scores the request, and returns an action. By
default the switch keeps signaling and media, and Falcon never sits in the
call.

In bridge mode Falcon is also a carrier on your switch. It fails clean calls
back before any answer, so the switch routes them to the next vendor. It
carries the suspicious calls, records both sides, and catches false answer
supervision (FAS).

One binary. One SQLite file. Falcon works without an external service.
Optional redacted telemetry is on by default. `FALCON_SHARE=false` turns it
off. A laptop and a fleet of a thousand nodes run the same build with the
same configuration.

Installs that share redacted telemetry get the network back for free: a
reputation score for every signer and dialer tool that any install saw, and
the FCC standing of every provider. See
[Share and get](#share-and-get-the-network-is-free).
