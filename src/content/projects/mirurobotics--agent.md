---
repo: "mirurobotics/agent"
name: "agent"
description: "Rust agent for device management"
readmeQualityOk: true
url: "https://github.com/mirurobotics/agent"
language: "Rust"
languages: ["Rust"]
languagePcts: [96]
stars: 6
forks: 1
openIssues: 0
closedIssues: 3
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2025-04-28T17:17:07Z"
lastCommitAt: "2026-12-22T20:22:48Z"
lastReleaseAt: "2025-09-05T20:50:05Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 82
maintainers: ["bens-agent", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/76c6ca8845bc8cbdea04f47c1fd58f8bfed1da34db115d69bf2c3e5b92e77aee/mirurobotics/agent"
---

# Miru Agent

The Miru Agent is a Rust binary that runs on devices (robots), manages configuration deployments, reports device state, and communicates with the Miru backend over HTTP and MQTT.

For detailed documentation and usage instructions, please visit the [official documentation](https://docs.mirurobotics.com/docs/agent-sdk).

## Repository structure

```text
agent/
├── daemon/                 # Main binary (miru-agent)
│   ├── src/                #   Application source
│   ├── tests/              #   Integration tests (mirrors src/ structure)
│   └── build.rs            #   Build script (embeds git hash, validates version)
├── api/                    # OpenAPI specs and codegen config
├── build/                  # Docker, GoReleaser, release scripts
├── libs/                   # API crates (src/models/ is generated, do not edit)
│   ├── backend-api/        #   Backend API client
│   ├── device-api-v02/     #   Device API v0.2 server
│   └── device-api-v03/     #   Device API v0.3 server
├── scripts/                # Dev tooling (test, lint, coverage, etc.)
└── testdata/               # Test fixtures
```
