---
repo: "academico-sis/academico"
name: "academico"
description: "Laravel & Filament-based school management platform for small and medium institutions"
readmeQualityOk: true
url: "https://github.com/academico-sis/academico"
homepage: "https://academico-sis.github.io/www/"
language: "PHP"
languages: ["PHP"]
languagePcts: [88]
topics: ["school", "lms", "student-information-system", "laravel", "looking-for-contributors", "filament", "filamentphp"]
stars: 417
forks: 161
openIssues: 0
closedIssues: 134
watchers: 20
contributors: 22
recentReleases: 3
createdAt: "2018-12-16T21:54:10Z"
lastCommitAt: "2026-12-16T16:48:10Z"
lastReleaseAt: "2026-12-05T08:47:35Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 98
undervaluedScore: 44
maintainers: ["thdebay", "dependabot[bot]", "allcontributors[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/8aa11bfe16bcb6d4c4476ba23aaf18c641cc82881064e37c124e41e3ab55cf85/academico-sis/academico"
discussionCount: 6
---

# Academico

Open-source school management for small and medium institutions: courses, enrollments, attendance, grades, invoicing and reports.

[Website](https://academico-sis.github.io/www/) · [Documentation](https://academico-sis.github.io/www/docs/) · [Discussions](https://github.com/academico-sis/academico/discussions) · [Hosted version](https://academico-sis.github.io/www/#open-source)

| Dashboard | Enrollments | Attendance |
|---|---|---|
|  |  |  |

## Getting started

This application runs in Docker using FrankenPHP (a modern PHP application server built on Caddy) and MariaDB.

### Prerequisites

- [Docker Desktop](https://www.docker.com/products/docker-desktop/), or Docker Engine with the Compose plugin

Nothing else is needed on your machine: PHP, Composer and Node run inside the containers.

### Quick start

1. Clone the repository:

```bash
git clone https://github.com/academico-sis/academico.git
cd academico
```

2. Start the containers and wait until the application is ready:

```bash
docker compose up -d --wait
```
