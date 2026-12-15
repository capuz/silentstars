---
repo: "exoplatform/adt"
name: "adt"
description: "Automated Deployment Tools for eXo products"
readmeQualityOk: true
url: "https://github.com/exoplatform/adt"
language: "Go"
languages: ["Go", "Shell"]
languagePcts: [29, 28]
stars: 6
forks: 9
openIssues: 0
closedIssues: 0
watchers: 17
contributors: 21
recentReleases: 0
createdAt: "2012-03-22T14:47:21Z"
lastCommitAt: "2026-12-15T17:00:39Z"
status: "watched"
tags: ["solo_builder", "legacy_hero", "community_watch", "fork_magnet"]
healthScore: 89
undervaluedScore: 69
maintainers: ["hbexo", "exo-swf", "aycherif"]
openGraphImageUrl: "https://opengraph.githubassets.com/53676f2633db392a9add7d26a27a92e3703c1dbbc90eb7aaddbcc891b789aea3/exoplatform/adt"
---

# ADT – Acceptance Deployment Tool

A set of Bash scripts, templates and a Go front-end (`adt-web`) that deploy eXo products
(eXo Platform, Meeds, GateIn…) as throw-away instances for testing, demos and
acceptance. Each instance gets its own ports, database, Apache vhost and,
optionally, a set of companion services running in Docker.

## What it does

- **Deploy** a product bundle from the eXo Maven repository (release, snapshot,
  or a rolling `-MLT` / `-MBL` / `-GA` version), configure it and start it.
- **Databases**: HSQLDB, host MySQL, or Docker MySQL, MariaDB, PostgreSQL,
  Oracle and SQL Server.
- **Companion services**, enabled per instance with `DEPLOYMENT_*_ENABLED`:
  Elasticsearch, Chat (with MongoDB), CMIS, Jitsi, Keycloak, OnlyOffice, CalDAV
  (Baïkal), Matrix, Mailpit, ClamAV, CloudBeaver, LDAP Account Manager (LAM),
  Frontail (live logs), Iframely, AI and Certbot (automatic TLS).
- **Reverse proxy**: one Apache vhost per instance, with LDAP authentication,
  optional HTTPS, per-instance Awstats and logrotate.
- **Remote debug** (JDWP) behind the authenticated vhost, with no exposed port.
