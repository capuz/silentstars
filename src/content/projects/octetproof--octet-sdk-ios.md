---
repo: "octetproof/octet-sdk-ios"
name: "octet-sdk-ios"
description: "iOS SDK for Octet"
readmeQualityOk: true
url: "https://github.com/octetproof/octet-sdk-ios"
language: "Swift"
languages: ["Swift"]
languagePcts: [100]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 1
createdAt: "2026-05-15T12:23:55Z"
lastCommitAt: "2026-12-24T12:31:47Z"
lastReleaseAt: "2026-10-09T10:57:20Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 78
undervaluedScore: 28
maintainers: ["ankeleralph", "btf8000"]
openGraphImageUrl: "https://opengraph.githubassets.com/ff671ab885ff57afe76caac36b3c6070870a6aadfa55a152584f1d3aba511008/octetproof/octet-sdk-ios"
---

**Ask where an iPhone is, and get a signed proof your backend can verify.**

> **Important**
>
> **Octet proves; you decide.** OctetSDK proves where the device is and returns the
> answer with a signed proof. It does not block, allow or change anything in your app or
> on your servers. Your backend verifies the proof and decides what happens to the
> request. If your backend ignores the answer, nothing is enforced.

## What it is

Most apps already use location, but they take the location a device reports as true.
A GPS reading or an IP address is easy to fake. Octet proves where a device is, so your
app can treat location as a fact. You can use it as a security factor, for example to
accept a payment approval only from a phone at the office. You can also use it for
compliance, for example to serve no one in a sanctioned country or to offer a game only
where it is licensed.

OctetSDK answers a location question, such as *"Is the device in the US?"*, with
**YES**, **NO** or **INDETERMINATE**, backed by evidence instead of a claim:
