---
repo: "RobiNN1/phpCacheAdmin"
name: "phpCacheAdmin"
description: "Web GUI for managing Redis, Memcached, APCu, OPCache and Realpath with data management."
readmeQualityOk: true
url: "https://github.com/RobiNN1/phpCacheAdmin"
homepage: "https://phpcacheadmin.com/"
language: "PHP"
languages: ["PHP"]
languagePcts: [73]
topics: ["cache", "redis", "gui", "memcached", "opcache", "php", "dashboard", "tailwindcss", "apcu", "admin"]
stars: 450
forks: 21
openIssues: 0
closedIssues: 70
watchers: 7
contributors: 1
recentReleases: 3
createdAt: "2022-06-26T19:20:14Z"
lastCommitAt: "2027-01-02T10:41:50Z"
lastReleaseAt: "2026-12-27T13:03:09Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 87
undervaluedScore: 40
maintainers: ["RobiNN1"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/507664280/2b6817bd-2208-481b-b6ef-4724dacbe5aa"
fundingLinks: ["GITHUB:https://github.com/RobiNN1", "CUSTOM:https://www.paypal.me/robertkelcak"]
---

> **Warning**
>
> phpCacheAdmin is meant to be used locally or on a private network. Do not put it on the public internet, if you do, it is
> at your own risk. There is no need to: a local copy can also connect to a production server.
>
> If you do it anyway, always [secure it properly](#access). AI-powered scanners that search the internet for vulnerable
> and unprotected tools are widespread now, an open dashboard will not stay unnoticed for long.

## Features

### General

- Clean, responsive interface with a **Dark Mode**.
- Switch between multiple configured servers for Redis, Memcached.
- **Table or tree view** of the key list, grouped by a configurable separator.
- **Namespace view** for Redis, Memcached and APCu (also on remote servers): key prefixes with their key count and memory, biggest first, on any database size.
- Back up and restore your data.
- Quickly find keys across your cache.
- View any key's details in a **modal** without leaving the list.
- View a value as **formatted, raw, or a hex dump**.
- **Converters** (gzip, zlib, ...) and **formatters** (unserialize) are applied automatically when a value is displayed.
