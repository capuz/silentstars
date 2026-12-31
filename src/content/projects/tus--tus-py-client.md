---
repo: "tus/tus-py-client"
name: "tus-py-client"
description: "A Python client for the tus resumable upload protocol"
readmeQualityOk: true
url: "https://github.com/tus/tus-py-client"
homepage: "https://tus.io/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 209
forks: 50
openIssues: 2
closedIssues: 40
watchers: 5
contributors: 27
recentReleases: 1
createdAt: "2016-09-16T07:09:36Z"
lastCommitAt: "2026-12-31T11:27:44Z"
lastReleaseAt: "2026-12-31T11:29:07Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 85
undervaluedScore: 30
maintainers: ["kvz", "ferhatelmas"]
openGraphImageUrl: "https://opengraph.githubassets.com/ab8b4c80cc5d4c4e3f8195560bc6991eff72866bf3f75fa2daab096acf8a7f0a/tus/tus-py-client"
---

# tus-py-client [](https://github.com/tus/tus-py-client/actions/workflows/CI.yml)

> **tus** is a protocol based on HTTP for _resumable file uploads_. Resumable
> means that an upload can be interrupted at any moment and can be resumed without
> re-uploading the previous data again. An interruption may happen willingly, if
> the user wants to pause, or by accident in case of a network issue or server
> outage.

**tus-py-client** is a Python client for uploading files using the _tus_ protocol to any remote server supporting it.

## Documentation

See documentation here: http://tus-py-client.readthedocs.io/en/latest/

## Get started

```bash
pip install tuspy
```

CRC32C checksums require an optional dependency:

```bash
pip install 'tuspy[crc32c]'
```

Now you are ready to use the api.
