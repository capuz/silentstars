---
repo: "www-donghanhcungban-org/X-Templates"
name: "X-Templates"
description: "X-Templates là khung phát triển phần mềm mã nguồn mở, kết hợp checklist theo quy mô, công cụ kiểm chất lượng và quy trình AI từ ý tưởng đến vận hành."
readmeQualityOk: true
url: "https://github.com/www-donghanhcungban-org/X-Templates"
homepage: "https://www-donghanhcungban-org.github.io/X-Templates/"
language: "Python"
languages: ["Python"]
languagePcts: [94]
topics: ["ai-agents", "automation", "developer-tools", "software-development", "software-quality"]
stars: 19
forks: 9
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 4
recentReleases: 10
createdAt: "2026-07-04T15:20:34Z"
lastCommitAt: "2026-12-29T05:36:58Z"
lastReleaseAt: "2026-12-18T09:55:00Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 90
undervaluedScore: 53
maintainers: ["www-donghanhcungban-org", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/aecdab9de3c8f16dded5f88e803ea05a2af110255544bf6620db1d1cd7daa8d0/www-donghanhcungban-org/X-Templates"
fundingLinks: ["CUSTOM:https://github.com/www-donghanhcungban-org/X-Templates#ủng-hộ-và-liên-hệ"]
---

# X-Templates — software development reference framework

**English** | [Tiếng Việt](#tiếng-việt)

X-Templates is an open-source software development framework combining a library of requirements, project-specific blueprints, quality checks, and an AI-agent workflow. It helps teams move from an idea or an existing repository through development, review, release, and operations, with evidence and human decision points where required.

The framework's detailed requirement library and most supporting documentation are currently in Vietnamese. See the [Vietnamese section](#tiếng-việt) for the complete command reference, operational details, and design decisions.

## Use it for a project

The installer and CLI require **CPython 3.13 or newer** and a POSIX environment. Linux is covered by CI; macOS is not currently covered. On Windows, use WSL2 or a DevContainer/Docker environment. See the [Vietnamese section](#tiếng-việt) for filesystem and runtime details.

The clone command takes the newest release tag, not `main`, so the installer can record where the copy came from.

Create a new project in a new or empty directory:
