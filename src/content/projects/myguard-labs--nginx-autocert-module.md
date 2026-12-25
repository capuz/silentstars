---
repo: "myguard-labs/nginx-autocert-module"
name: "nginx-autocert-module"
description: "nginx module to automate tls certificates with dual-certifate, wildcard, ip-cert, PQC/MTC."
readmeQualityOk: true
url: "https://github.com/myguard-labs/nginx-autocert-module"
homepage: "https://deb.myguard.nl/articles/nginx-autocert-module/"
language: "C"
languages: ["C", "Shell"]
languagePcts: [61, 23]
topics: ["angie", "nginx", "acme", "tls", "wildcard-certificates", "dual-certificate", "ecdsa", "merkle", "merkle-tree", "merkle-tree-certificates"]
stars: 8
forks: 0
openIssues: 0
closedIssues: 2
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2026-06-17T20:17:31Z"
lastCommitAt: "2026-12-25T10:55:44Z"
lastReleaseAt: "2026-08-10T10:37:52Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 100
undervaluedScore: 55
maintainers: ["eilandert"]
openGraphImageUrl: "https://opengraph.githubassets.com/4b84068839bc622291dc554f9ce96baef40b318a1228bf859a86400ab1d2fa38/myguard-labs/nginx-autocert-module"
fundingLinks: ["PATREON:https://patreon.com/coding4coffee"]
---

# nginx-autocert-module

**Automatic TLS certificates inside nginx and Angie.**

`nginx-autocert-module` gets, serves and renews certificates with
[ACME](https://datatracker.ietf.org/doc/html/rfc8555). No certbot. No cron job.
Put `autocert on;` in a `server` block. The module reads the names from
`server_name` and asks Let's Encrypt for them.

It can also:

- use another ACME CA, with External Account Binding (EAB) if the CA asks for
  it (ZeroSSL, Sectigo and Google do);
- issue wildcard and IP-address certificates;
- issue ECDSA P-384 (the default), P-256, RSA, or one EC and one RSA
  certificate for the same name;
- keep its own store layout or a certbot-compatible `live/` layout;
- run next to Angie's native `acme` module.

Worker 0 does the ACME work. All workers serve the certificates.

> New here? Read the walkthrough:
> **[Automatic TLS Certs, No Certbot](https://deb.myguard.nl/articles/nginx-autocert-module/)**
> on deb.myguard.nl.

---

## Quick start — set and forget

This is the whole configuration:
