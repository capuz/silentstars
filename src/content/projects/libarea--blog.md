---
repo: "LibArea/blog"
name: "blog"
description: "Publishing system with Twig themes, EditorJS editor, plugins, threaded comments, WebP images, SEO & analytics. Domain logic is decoupled from the framework behind small interfaces, so the core is easy to test and swap."
readmeQualityOk: true
url: "https://github.com/LibArea/blog"
homepage: "https://w3a.su"
language: "PHP"
languages: ["PHP"]
languagePcts: [77]
topics: ["blog", "blog-engine", "cms", "editorjs", "framework", "hleb2", "mysql", "php", "plugins", "twig"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 10
createdAt: "2026-12-06T12:33:44Z"
lastCommitAt: "2026-12-24T10:49:18Z"
lastReleaseAt: "2026-12-12T02:20:19Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 55
maintainers: ["evgip"]
openGraphImageUrl: "https://opengraph.githubassets.com/2dc91cd99c2343a4cd7e262b04b6a287ceef5b5a914f6dd319b839fd121adf66/LibArea/blog"
---

**English** · [Русский](https://github.com/LibArea/blog/blob/HEAD/README.ru.md)

# Blog

A publishing system with Twig themes, an EditorJS editor and a plugin system.

## Requirements

- PHP 8.2+ (extensions: pdo_mysql, mbstring, fileinfo, gd, exif)
- MySQL 8+ or MariaDB 10.5+
- Composer 2 — the repository does not contain `vendor/`, dependencies are installed on setup
- Write access to `storage/` (cache, logs, backups) and `public/uploads/`

## Installing

1. Get the sources: `git clone` or the repository archive.
2. Install dependencies: `composer install --no-dev --optimize-autoloader`
   (for development — `composer install`).
3. Point the DocumentRoot at the `public/` directory.
4. Create an empty MySQL database with the `utf8mb4` charset.
5. Open the site in a browser — it redirects to the `/install.php` wizard;
   enter the database details and the administrator account.

Migrations run inside PHP (no `exec()`, no console) and `.env` is generated automatically,
including `APP_KEY` and the site URL.

### Running locally

```bash
composer install
php -S 127.0.0.1:8033 -t public bin/router.php
```
