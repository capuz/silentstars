---
repo: "lufox-digital/ldap-manager"
name: "ldap-manager"
description: "Web frontend for LDAP"
readmeQualityOk: true
url: "https://github.com/lufox-digital/ldap-manager"
language: "Go"
languages: ["Go"]
languagePcts: [79]
topics: ["activedirectory", "ldap", "golang", "application"]
stars: 17
forks: 5
openIssues: 6
closedIssues: 38
watchers: 1
contributors: 9
recentReleases: 0
createdAt: "2023-10-02T10:38:21Z"
lastCommitAt: "2026-12-24T11:20:17Z"
lastReleaseAt: "2025-01-31T13:21:54Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 97
undervaluedScore: 68
maintainers: ["CybotTM"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/699289712/74a38cd6-e898-4cfc-892b-cd881725ba28"
discussionCount: 0
---

# LDAP Manager

**Web-based LDAP administration interface for managing users, groups, and computers.**

Supports both Active Directory and OpenLDAP with per-user credential binding.

## Features

- Browse, search, and filter users, groups, and computers
- Export a filtered list or a selection of users, groups, or computers as CSV, JSON or LDIF
- Compare two users side by side: attributes and direct group memberships
- View and edit user details, group memberships, and attributes
- Per-user LDAP credential binding (no shared admin account required)
- Active Directory and OpenLDAP support with automatic detection
- Direct-bind authentication fallback for non-person accounts
- Configurable via environment variables or command-line flags
- LDAP connection pooling with health checks
- LRU caching with background refresh
- Distroless Docker image (13 MB, nonroot, read-only filesystem)
- Multi-platform builds (linux/amd64, linux/arm64, darwin, windows)

## Quick Start (local test run)

This section gets the app running on your own machine. It is not a production
setup — see [Production setup](#production-setup) before serving it to anyone else.
