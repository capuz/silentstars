---
repo: "nikaro/wirelogd"
name: "wirelogd"
description: "logging daemon for wireguard"
readmeQualityOk: true
url: "https://github.com/nikaro/wirelogd"
language: "Go"
languages: ["Go"]
languagePcts: [94]
topics: ["logging", "wireguard"]
stars: 69
forks: 8
openIssues: 0
closedIssues: 8
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2021-08-22T13:11:59Z"
lastCommitAt: "2026-07-21T16:57:10Z"
lastReleaseAt: "2025-01-29T00:09:51Z"
status: "quiet"
tags: ["legacy_hero"]
healthScore: 65
undervaluedScore: 27
maintainers: ["nikaro"]
openGraphImageUrl: "https://opengraph.githubassets.com/46d2347e38322f292bde6832a08232b64f9eb782503c1eb1e50a92f47a8486b4/nikaro/wirelogd"
---

# Wirelogd

Wirelogd is a logging daemon for WireGuard. Since WireGuard itself does not log
the state of its peers (and since it is UDP based so there is no concept of
"connection state"), Wirelogd relies on the latest handshake to determine if a
peer is active or inactive. While there is trafic the handshake should be
renewed every 2 minutes. If there is no trafic handshake is not renewed. Based
on this behavior we assume that if there is no new handshake after a while
(default Wirelogd timeout value is 5 minutes), the client is probably inactive.

Output in journalctl will look like this:

```
# journalctl -t wirelogd -f
juin 12 15:19:12 hostname wirelogd[15233]: {"level":"info","time":"2022-06-12T11:29:25+02:00","message":"start wirelogd"}
juin 12 15:19:37 hostname wirelogd[15233]: {"level":"info","peer":{"interface":"wg0","public_key":"xr4lhgUWOQHTWf5rYTr2Ia0710xsCNaKAl8PtNTp3TQ=","endpoint":"203.0.113.162:57891","allowed_ips":"192.0.2.119"},"state":"active","time":"2022-06-12T11:28:01+02:00"}
```
