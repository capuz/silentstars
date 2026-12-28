---
repo: "Quiq/webauthn_proxy"
name: "webauthn_proxy"
description: "Proxy for enforcing webauthn authentication"
readmeQualityOk: true
url: "https://github.com/Quiq/webauthn_proxy"
language: "Go"
languages: ["Go"]
languagePcts: [77]
stars: 150
forks: 18
openIssues: 0
closedIssues: 4
watchers: 7
contributors: 11
recentReleases: 1
createdAt: "2022-01-03T20:49:01Z"
lastCommitAt: "2026-12-28T14:38:29Z"
lastReleaseAt: "2026-11-23T15:12:44Z"
status: "thriving"
tags: []
healthScore: 75
undervaluedScore: 30
maintainers: ["roman-vynar", "dmotte", "misty98"]
openGraphImageUrl: "https://opengraph.githubassets.com/4dd68f03c1e31d4512b9d448b84c368e0be9488dbe8900900280ae32ffe6ceb7/Quiq/webauthn_proxy"
---

# WebAuthn Proxy

A standalone reverse-proxy for passwordless Webauthn authentication. Supports hardware authenticators like Yubikey, Touch ID etc.

| Login | Registration |
|:---:|:---:|
|  |  |

## Quick Start

### Using Docker (Recommended)

```bash
# Run the proxy
docker run --rm -ti -p 8080:8080 quiq/webauthn_proxy:latest

# With custom config
docker run --rm -ti -p 8080:8080 -v /path/to/config:/opt/config:ro quiq/webauthn_proxy:latest

# Generate cookie secret for your configuration
docker run --rm --log-driver=none quiq/webauthn_proxy:latest -generate-secret
```

### Using Go

```bash
# Run directly
go run .

# Build
go build -o webauthn_proxy . && chmod +x webauthn_proxy
./webauthn_proxy -v
```

## Setup

1. **Configuration**: Create `config/config.yml` with your settings (see [Configuration](#configuration)).
   `rpOrigins` is required, the proxy will not start without it.
2. **Credentials**: Create a credentials file. You can use the example as starting point:

   ```bash
   cp config/credentials.yml.example config/credentials.yml
   ```
