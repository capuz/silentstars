---
repo: "OpenPrinting/goipp"
name: "goipp"
description: "Package goipp implements the IPP core protocol in pure Go (RFC 8010)"
readmeQualityOk: true
url: "https://github.com/OpenPrinting/goipp"
language: "Go"
languages: ["Go"]
languagePcts: [100]
stars: 46
forks: 16
openIssues: 0
closedIssues: 5
watchers: 2
contributors: 7
recentReleases: 0
createdAt: "2020-01-08T23:43:22Z"
lastCommitAt: "2026-12-19T09:29:08Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 55
undervaluedScore: 41
maintainers: ["alexpevzner"]
openGraphImageUrl: "https://opengraph.githubassets.com/a3d839555256557dff32f9d2c5b1233c5d506b647565fd77d427e40ef4247ab4/OpenPrinting/goipp"
discussionCount: 1
---

# goipp

The goipp library is a fairly complete implementation of the IPP core protocol
[RFC 8010](https://www.rfc-editor.org/info/rfc8010/) in pure Go. Essentially,
it is an IPP message parser/composer. Transport is not implemented here,
because the Go standard library has an excellent built-in HTTP client and
server, and it doesn't make a lot of sense to duplicate that here.

High-level requests, like "print a file", are also not implemented, only the
low-level stuff.

The library has been used in production for years in
[ipp-usb](https://github.com/OpenPrinting/ipp-usb) and several third-party
projects. It follows strict backward-compatibility guarantees similar to the Go
standard library — existing public APIs will not be broken.

All documentation is on [pkg.go.dev](https://pkg.go.dev/github.com/OpenPrinting/goipp).
Pull requests are welcome, assuming they don't break the existing API.
