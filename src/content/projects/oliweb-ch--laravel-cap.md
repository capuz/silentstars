---
repo: "oliweb-ch/laravel-cap"
name: "laravel-cap"
description: "Laravel package for Cap — self-hosted proof-of-work CAPTCHA. Middleware, validation rule and Facade included."
readmeQualityOk: true
url: "https://github.com/oliweb-ch/laravel-cap"
language: "PHP"
languages: ["PHP"]
languagePcts: [95]
topics: ["captcha", "laravel", "middleware", "proof-of-work", "spam-protection"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 5
createdAt: "2026-05-07T07:46:22Z"
lastCommitAt: "2026-12-18T15:08:18Z"
lastReleaseAt: "2026-12-17T12:38:21Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 92
undervaluedScore: 59
maintainers: ["oli217"]
openGraphImageUrl: "https://opengraph.githubassets.com/4b341273aa6a7f5ea9b10a7720c4d3dfafda72bd3d1e2592f2865b535de08ea2/oliweb-ch/laravel-cap"
---

# laravel-cap

A Laravel wrapper for [Cap](https://github.com/tiagozip/cap) — the self-hosted, privacy-friendly CAPTCHA alternative based on Proof-of-Work.

Cap works without tracking, cookies, or third-party services. This package integrates server-side token verification into Laravel through a service, a facade, a middleware, a validation rule, and Blade directives.

## Requirements

- PHP **^8.2**
- Laravel **12 or 13**
- A running [Cap instance](https://trycap.dev/guide/) (self-hosted via Docker) — **capd v4** required

> **Server version compatibility**
>
> The PHP verification layer (`Cap::verify`, middleware, rule) calls `/siteverify` and is compatible
> with any Cap server version.
>
> The bundled widget (`cap-widget.js@0.1.69`) targets **capd v4**. It sends behavior scoring data
> and browser signals introduced in that version. Using it against a Cap v3 server with
> instrumentation enabled will likely cause `[instr_timeout]` errors. Basic PoW without instrumentation may still work, but
> this combination is untested and unsupported.

## Installation

```bash
composer require oliweb/laravel-cap
```
