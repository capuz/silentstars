---
repo: "picatz/jose"
name: "jose"
description: "🔏 JavaScript Object Signing and Encryption (JOSE)"
readmeQualityOk: true
url: "https://github.com/picatz/jose"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["jose", "jwt", "jws", "jwe", "jwk", "golang"]
stars: 10
forks: 1
openIssues: 2
closedIssues: 3
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2022-02-16T22:48:59Z"
lastCommitAt: "2026-12-20T14:55:56Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 86
undervaluedScore: 68
maintainers: ["picatz", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/077f26946369a3b0d9a76919798d61c3a99d0b4afbb652b8e4a3b8a5291811f9/picatz/jose"
---

# JOSE

A JOSE toolkit for Go that is secure by default, built on the standard
library alone, and organized around the RFCs: JWS, JWE, JWK and JWT
([RFC 7515](https://www.rfc-editor.org/rfc/rfc7515.html),
[7516](https://www.rfc-editor.org/rfc/rfc7516.html),
[7517](https://www.rfc-editor.org/rfc/rfc7517.html),
[7519](https://www.rfc-editor.org/rfc/rfc7519.html)), the
[RFC 8725](https://www.rfc-editor.org/rfc/rfc8725.html) best current practices,
DPoP ([RFC 9449](https://www.rfc-editor.org/rfc/rfc9449.html)), and
attenuation chains built from them. A verifier takes the algorithm from your
allowlist and never from the token, refuses `alg: none`, and checks issuer,
audience and expiry unless you waive them by name. Package documentation cites
the RFC section behind each behaviour.

## Install

Requires Go 1.27 or later with the default JSON v2 support enabled.

```console
$ go get github.com/picatz/jose@latest
```

There are no dependencies beyond the Go standard library.

## Quickstart

Save this program as `main.go` in a Go module after installing the package.
Run `go run main.go` to sign a short-lived JWT, verify it, and print `alice`.
