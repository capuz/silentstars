---
repo: "gijzelaerr/s7commplus-python"
name: "s7commplus-python"
description: "Pure-Python S7CommPlus communication for Siemens S7-1200 and S7-1500 PLCs"
readmeQualityOk: true
url: "https://github.com/gijzelaerr/s7commplus-python"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["plc", "python", "s7commplus", "siemens", "siemens-s7"]
stars: 32
forks: 9
openIssues: 6
closedIssues: 60
watchers: 3
contributors: 8
recentReleases: 10
createdAt: "2026-09-17T10:47:14Z"
lastCommitAt: "2026-12-16T09:10:26Z"
lastReleaseAt: "2026-12-09T06:33:38Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 48
maintainers: ["gijzelaerr", "bvanelli", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/f7c0a95b9fce2443cfb16c816610b0b9df4a0e6147d4e6e2bc27d72f85176c23/gijzelaerr/s7commplus-python"
---

# s7commplus-python

Pure-Python S7CommPlus communication for Siemens S7-1200 and S7-1500 PLCs.
It supports S7CommPlus V1, V2 (TLS), and V3; synchronous and asyncio clients;
and a server emulator for testing. Both clients support legacy V1 SessionKey
authentication, validated on a real S7-1200 (sync and async clients), an
S7-1500 (sync client), and S7-PLCSIM Advanced (sync and async clients). The
async runs used the connect frames the async client sent before
[#200](https://github.com/gijzelaerr/s7commplus-python/pull/200); it now
sends the sync client's CreateObject and SessionSetup frames, which have not yet
been retested with `AsyncClient` on hardware.

> **Warning**
>
> This is an unofficial implementation and is not affiliated with, endorsed by, or
> supported by Siemens AG. Test against an isolated, non-safety-critical controller
> before using it in production or safety-relevant environments.

## Install

Install the latest stable release from
[PyPI](https://pypi.org/project/s7commplus/):

```bash
python -m pip install --upgrade s7commplus
```

The package and its import are named `s7commplus`.
