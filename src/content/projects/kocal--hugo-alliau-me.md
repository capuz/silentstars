---
repo: "Kocal/hugo.alliau.me"
name: "hugo.alliau.me"
description: "My website, my blog and my CV"
readmeQualityOk: true
url: "https://github.com/Kocal/hugo.alliau.me"
homepage: "https://hugo.alliau.me/"
language: "PHP"
languages: ["PHP"]
languagePcts: [79]
topics: ["blog", "cv", "php", "symfony"]
stars: 6
forks: 2
openIssues: 2
closedIssues: 32
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2024-03-10T15:17:45Z"
lastCommitAt: "2026-12-26T12:01:51Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 97
undervaluedScore: 86
maintainers: ["Kocal", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/50ac320a86df718c652b6b3ce9ac052ba14b495e9dfa4ef701225a47dd5aacca/Kocal/hugo.alliau.me"
fundingLinks: ["GITHUB:https://github.com/Kocal", "CUSTOM:paypal.me/HAlliaume"]
---

# hugo.alliau.me

My website, built with:

- [Symfony 8.1](https://symfony.com/8)
- [Vite](https://vite.dev/) with [Symfony Reprise](https://github.com/symfony/reprise)
- [Symfony UX CSS](https://github.com/symfony/ux-css)
- [PostgreSQL](https://www.postgresql.org/)
- [EasyAdminBundle](https://symfony.com/bundles/EasyAdminBundle/current/index.html)
- [Docker](https://www.docker.com/) and [Docker Compose](https://docs.docker.com/compose/)
- [FrankenPHP](https://frankenphp.dev/fr/)
- [RustFS](https://rustfs.com/) as S3-compatible storage for blog images
- [Imagor](https://github.com/cshum/imagor) as image server, through [Symfony UX Image](https://github.com/symfony/ux/tree/3.x/src/Image)
- [Symfony CLI](https://github.com/symfony-cli/symfony-cli)
- Deployed with [Coolify](https://coolify.io/)

## Requirements

- [Symfony CLI](https://symfony.com/download)
- Docker and Docker Compose
- PHP 8.5
- Node.js 26 and [pnpm](https://pnpm.io/)

## Installation

1. Clone the repository
2. Create a `.env.local` file and configure the environment (if needed):

```shell
cp .env .env.local
```

3. Install the environment and project

```shell
make install
```
