---
repo: "dtykocki/virus_total"
name: "virus_total"
description: "Elixir OTP application for the VirusTotal Public API v2.0"
readmeQualityOk: true
url: "https://github.com/dtykocki/virus_total"
language: "Elixir"
languages: ["Elixir"]
languagePcts: [100]
stars: 11
forks: 2
openIssues: 0
closedIssues: 1
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2016-02-21T10:25:33Z"
lastCommitAt: "2026-12-27T15:27:00Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 100
undervaluedScore: 42
maintainers: ["dtykocki"]
openGraphImageUrl: "https://opengraph.githubassets.com/862cbb018d406ebc4caa7f591b52a7dc75c0aeb638df36fcff9b8673e07be852/dtykocki/virus_total"
---

# VirusTotal

**VirusTotal** is an Elixir OTP application for the [`VirusTotal Public API v2.0`](https://www.virustotal.com/en/documentation/public-api/v2/).

## Things you can do with `VirusTotal`:
1. Start several `gen_servers` representing different applications defined by different VirusTotal API keys.
2. Send and scan files.
3. Retrieve file scan reports.
4. Send and scan URLs.
5. Retrieve URL scan reports.
6. Retrieve IP address reports.
7. Retrieve domain reports.
8. Comment on existing resources.

## Runtime and tests

Mix accepts Elixir 1.17 and later 1.x releases (`~> 1.17`). CI tests the latest patch of Elixir 1.17.x, 1.18.x, and 1.19.x against OTP 27.3.3; newer Elixir 1.x releases are allowed but not yet tested. OTP 26 and earlier are not supported: the client uses the `:json` module introduced in OTP 27.

Run `mix deps.get` and then `mix test`. Tests replay recorded v2 responses or use local doubles; no VirusTotal API key is needed. They characterize this client, not availability of the live v2 service.
