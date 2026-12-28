---
repo: "jeremyko/ASockLib"
name: "ASockLib"
description: "a simple, easy to use cross-platform c++11 header-only socket library for linux, macOS, windows"
readmeQualityOk: true
url: "https://github.com/jeremyko/ASockLib"
language: "C++"
languages: ["C++"]
languagePcts: [97]
topics: ["tcp", "udp", "domain-socket", "epoll", "kqueue", "iocp", "winsock", "cross-platform"]
stars: 22
forks: 11
openIssues: 0
closedIssues: 0
watchers: 4
contributors: 2
recentReleases: 4
createdAt: "2017-02-05T09:22:31Z"
lastCommitAt: "2026-12-28T13:17:29Z"
lastReleaseAt: "2026-12-27T15:18:27Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 80
undervaluedScore: 63
maintainers: ["jeremyko"]
openGraphImageUrl: "https://opengraph.githubassets.com/a77725c133e87eaadf454c7f0ed86df079d2ef6e2b9f9e29da117fca398e7fd5/jeremyko/ASockLib"
---

# ASockLib

**A portable C++11 header-only library for exchanging messages and files over TCP, UDP and Unix domain sockets.**

You send a message, and the callback of the other side gets the whole message. ASock does the
rest: splitting the byte stream into messages, waiting when the peer is slow, and sending from
any thread. The same code works on Linux, macOS and Windows, and they can talk to each other.

To communicate with a program that uses another library, see [Wire format](#wire-format).

## Features

- Supports TCP, UDP and Unix Domain Socket(UDS).
- Supports TLS for TCP (optional, needs OpenSSL).
- Sends files of any size (TCP, TLS, UDS).
- Streams large data with little memory: `OnSendReady()` tells you when to send more (TCP, TLS, UDS).
- It performs buffering internally(TCP,UDS).
- When all user data is received, the user-specified callback is called.
- No repeat send calls until all are sent. When send returns
WSAEWOULDBLOCK / EWOULDBLOCK / EAGAIN, It will be added to the queue and sent later.
- Composition or Inheritance class usage.
- Using epoll (linux), kqueue (macOS) and winsock (windows).
- No additional dependencies required (except for TLS).
