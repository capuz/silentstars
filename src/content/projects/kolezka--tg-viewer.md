---
repo: "kolezka/tg-viewer"
name: "tg-viewer"
description: "OSINT toolkit for macOS — extract, decrypt, and browse Telegram data offline, including deleted messages and secret chats. Decrypts SQLCipher .tempkeyEncrypted databases and parses the Postbox binary format."
readmeQualityOk: true
url: "https://github.com/kolezka/tg-viewer"
language: "Python"
languages: ["Python"]
languagePcts: [75]
topics: ["decryption", "deleted-messages", "forensics", "macos", "osint", "osint-tool", "postbox", "secret-chat", "sqlcipher", "telegram"]
stars: 10
forks: 0
openIssues: 0
closedIssues: 4
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-03-25T12:29:56Z"
lastCommitAt: "2026-12-13T19:22:26Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 84
undervaluedScore: 34
maintainers: ["kolezka"]
openGraphImageUrl: "https://opengraph.githubassets.com/8f0b4196291c343dab5523506255af6a2db83d267e33f042d7d3c5fd18e614c2/kolezka/tg-viewer"
discussionCount: 1
---

```text
  ████████╗ ██████╗       ██╗   ██╗██╗███████╗██╗    ██╗███████╗██████╔╗
  ╚══██╔══╝██╔════╝       ██║   ██║██║██╔════╝██║    ██║██╔════╝██╔══██╗
     ██║   ██║  ███╗█████╗ ██║   ██║██║█████╗  ██║ █╗ ██║█████╗  ██████╔╝
     ██║   ██║   ██║╚════╝ ╚██╗ ██╔╝██║██╔══╝  ██║███╗██║██╔══╝  ██╔══██╗
     ██║   ╚██████╔╝        ╚████╔╝ ██║███████╗╚███╔███╔╝███████╗██║  ██║
     ╚═╝    ╚═════╝          ╚═══╝  ╚═╝╚══════╝ ╚══╝╚══╝ ╚══════╝╚═╝  ╚═╝
```

# Telegram Data Viewer

macOS toolkit for extracting, decrypting, and browsing Telegram messages — including deleted messages and secret chats.

> All processing is local and offline. No network connections, no API calls.

## Search synthetic parsed messages offline

`tg-viewer-search` is installed with the viewer Python package. It needs standard Python SQLite with FTS5 enabled, not SQLCipher or a running server. From a checkout, use `PYTHONPATH=apps python3 -m tg_core.offline_search` in place of `tg-viewer-search`.

```sh
# Example input: synthetic-a.json contains [{"text":"Fold a paper lantern"}].
tg-viewer-search build demo.sqlite synthetic-a.json
tg-viewer-search search demo.sqlite 'paper lantern' --limit 5
```
