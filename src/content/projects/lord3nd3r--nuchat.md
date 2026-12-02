---
repo: "lord3nd3r/NUchat"
name: "NUchat"
description: "A modern, full-featured IRC client built with Qt 6 and QML — inspired by HexChat."
readmeQualityOk: true
url: "https://github.com/lord3nd3r/NUchat"
language: "C++"
languages: ["C++", "QML"]
languagePcts: [58, 38]
topics: ["chat", "chat-application", "irc", "irc-client", "python", "qt6", "qt6-application", "qt6-gui", "freebsd", "linux"]
stars: 9
forks: 0
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 5
createdAt: "2026-02-27T22:32:31Z"
lastCommitAt: "2026-12-01T23:57:14Z"
lastReleaseAt: "2026-10-31T02:51:06Z"
status: "thriving"
tags: ["hidden_gem", "funded", "release_machine"]
healthScore: 72
undervaluedScore: 53
maintainers: ["lord3nd3r", "cursoragent"]
openGraphImageUrl: "https://opengraph.githubassets.com/2776ce4968c40c1bb33095561c22ec1c00133cbb3c41503681dce9e395e1423c/lord3nd3r/NUchat"
fundingLinks: ["CUSTOM:https://3nd3r.net/donate"]
---

# NUchat

A modern, full-featured IRC client built with Qt 6 and QML — inspired by HexChat.

See [CHANGELOG.md](https://github.com/lord3nd3r/NUchat/blob/HEAD/CHANGELOG.md) for what's new in each release.

---

## Screenshot

The image is an earlier window. The current UI adds a menu bar, a topic bar (channel, modes, and topic), nick mode buttons, and a status bar with the lag meter. The picture was not replaced.

---

## Features

- **Multi-server** — connect to multiple networks simultaneously
- **SSL/TLS** on all connections with **per-network SASL** and **NickServ auto-identify**. The connection implements **PLAIN** and **EXTERNAL** only. `AUTHENTICATE PLAIN` is split into 400-byte chunks. A PEM client certificate and unencrypted key from Preferences are presented on the TLS handshake. The network list also offers `SCRAM-SHA-256` and `ECDSA-NIST256P-CHALLENGE`. The SASL preferences combo lists SCRAM-SHA-256 and ECDSA-NIST256P among other labels. Those choices are stored, and the connection rejects anything other than `PLAIN` and `EXTERNAL`. `auth/methodIndex` is saved and is not read when connecting
- **IRCv3** — requests `server-time` and `multi-prefix`.
