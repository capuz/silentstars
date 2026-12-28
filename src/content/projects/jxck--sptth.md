---
repo: "Jxck/sptth"
name: "sptth"
description: "reverse https proxy (https <-> sptth) for local development"
readmeQualityOk: true
url: "https://github.com/Jxck/sptth"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 136
forks: 8
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2023-09-05T16:09:46Z"
lastCommitAt: "2026-12-28T13:51:33Z"
lastReleaseAt: "2026-02-25T15:52:02Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 26
maintainers: ["Jxck"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/687568129/25639f9b-adc9-4871-9623-6a678c2647a1"
---

# sptth

All-in-one tool for local server development with **valid HTTPS**.

## Concept

Do you usually develop with URLs like `http://localhost:3000`?
`localhost` is a special hostname and behaves differently from production, so things that work locally can fail after deployment on `https://${your-production-domain}`.

Previously, setting up local real-domain HTTPS usually required three separate privileged steps:

1. Map domain -> `127.0.0.1` (`/etc/hosts` or DNS settings)
2. Create/install a local CA and issue certs (for example with `mkcert`)
3. Bind a server on port `443`

That meant dealing with `sudo` across multiple tools and steps.

`sptth` now bundles everything needed to develop locally on real domains such as `https://${your-production-domain}`.

- Local DNS
- Local CA
- Local reverse proxy

You can start all of them with one `sudo` command and test locally in conditions closer to production.

`sptth` consolidates this into one flow:

```sh
sudo sptth config.toml
```

One command, one `sudo`, one process for all local development.

## Caution

> **Caution**
>
> `sptth` changes your local system settings.
> **Use it at your own risk**
