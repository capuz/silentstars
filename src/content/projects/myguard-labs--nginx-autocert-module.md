---
repo: "myguard-labs/nginx-autocert-module"
name: "nginx-autocert-module"
description: "nginx module to automate tls certificates with dual-certifate, wildcard, ip-cert, PQC/MTC."
readmeQualityOk: true
url: "https://github.com/myguard-labs/nginx-autocert-module"
homepage: "https://deb.myguard.nl/articles/nginx-autocert-module/"
language: "C"
languages: ["C", "Shell"]
languagePcts: [58, 25]
topics: ["angie", "nginx", "acme", "tls", "wildcard-certificates", "dual-certificate", "ecdsa", "merkle", "merkle-tree", "merkle-tree-certificates"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-06-17T20:17:31Z"
lastCommitAt: "2026-12-17T11:29:00Z"
lastReleaseAt: "2026-08-10T10:37:52Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 100
undervaluedScore: 56
maintainers: ["eilandert", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/985b1fcc72ae7314cd21c66eac44b2f0147717c6ab02e92b6819e55d519b3bcc/myguard-labs/nginx-autocert-module"
fundingLinks: ["PATREON:https://patreon.com/coding4coffee"]
---

# nginx-autocert-module

See [.github/CI.md](https://github.com/myguard-labs/nginx-autocert-module/blob/HEAD/.github/CI.md) for details on what each workflow gates and
when it runs.

**Automatic TLS certificates inside nginx and Angie.**

`nginx-autocert-module` obtains, serves and renews certificates using
[ACME](https://datatracker.ietf.org/doc/html/rfc8555). Enable it with
`autocert on;` in a `server` block. The module reads the names to request
from `server_name` and uses Let's Encrypt by default. You can point it at
another compatible ACME CA.

The module supports wildcard and IP-address certificates. It defaults to
an ECDSA P-384 certificate and can also issue RSA or one EC and one RSA
certificate for the same host. OpenSSL picks a certificate the client
supports. The module can run alongside Angie's native `acme` module.

> 📖 New here? Start with the walkthrough:
> **[Automatic TLS Certs, No Certbot](https://deb.myguard.nl/articles/nginx-autocert-module/)**
> on deb.myguard.nl.

---
