---
repo: "daquinoaldo/https-localhost"
name: "https-localhost"
description: "HTTPS server running on localhost"
readmeQualityOk: true
url: "https://github.com/daquinoaldo/https-localhost"
homepage: "https://www.npmjs.com/package/https-localhost"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["localhost", "https", "https-server", "http2", "ssl", "certification-authority", "ca", "certificate", "local-development", "nodejs"]
stars: 304
forks: 41
openIssues: 1
closedIssues: 44
watchers: 5
contributors: 10
recentReleases: 0
createdAt: "2018-07-27T09:41:10Z"
lastCommitAt: "2026-12-27T10:38:25Z"
lastReleaseAt: "2026-09-06T14:16:59Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 76
undervaluedScore: 23
maintainers: ["daquinoaldo", "github-actions[bot]", "PNHD"]
openGraphImageUrl: "https://opengraph.githubassets.com/2d7cbb0f792209aec906eae2725e9f8c66873fb8a0c04cb2550a81997d3e3fbe/daquinoaldo/https-localhost"
---

# HTTPS server running on localhost

Run a server on localhost with a locally-trusted SSL certificate. Serve static files, proxy an existing server, define your own routes, or import it as a module in your project.

The certificate is provided by [mkcert](https://github.com/FiloSottile/mkcert). It automatically creates and installs a local CA in the system and browser root stores, and uses it to generate certificates that your machine trusts. **These are not valid certificates, they are for development only, and will only work in your machine.**

Certificates support macOS, Linux and Windows. [The full list of supported root stores is available in the original repo](https://github.com/FiloSottile/mkcert/blob/v1.4.4/README.md#supported-root-stores).

## Install and use standalone

```sh
# install
npm i -g https-localhost

# run
serve ~/myproj
```

Usage notes:
