---
repo: "rain7788/dotnet10-vue3-admin-clean-architecture"
name: "dotnet10-vue3-admin-clean-architecture"
description: "🚀 A high-performance Enterprise Admin Template based on .NET 10 (Preview) and Vue 3. Featuring Clean Architecture, RBAC, and solid infrastructure. / A high-performance enterprise-grade admin template built on .NET 10 and Vue 3, using clean architecture."
originalDescription: "🚀 A high-performance Enterprise Admin Template based on .NET 10 (Preview) and Vue 3. Featuring Clean Architecture, RBAC, and solid infrastructure. / 基于 .NET 10 与 Vue 3 的高性能企业级后台管理模板，采用整洁架构。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/rain7788/dotnet10-vue3-admin-clean-architecture"
language: "C#"
languages: ["C#", "Vue", "TypeScript"]
languagePcts: [38, 28, 27]
topics: ["admin-dashboard", "aspnet-core", "backend-template", "boilerplate", "clean-architecture", "csharp", "dotnet-10", "element-plus", "framework", "rbac"]
stars: 19
forks: 4
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-01-21T12:30:36Z"
lastCommitAt: "2026-12-22T08:56:48Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 57
undervaluedScore: 40
maintainers: ["rain7788"]
openGraphImageUrl: "https://opengraph.githubassets.com/871a993a4634bbdbf962ac07e70a0265096dd56e3d1e03e3e0e4a14564f9a410/rain7788/dotnet10-vue3-admin-clean-architecture"
---

# Art Admin

A clean-architecture backend built on .NET 10 with **Minimal API** and a Vue 3 frontend (a deeply customized "Obsidian Precision" geek workbench). It provides complete permission management, user authentication, multi-client API routing, and seamless frontend release updates.

## 🌟 Features

- **Clean Architecture** - Four-layer separation (Api / Core / Domain / Infra)
- **Automatic Dependency Injection** - Services are registered automatically via the `[Service]` attribute
- **Automatic Route Registration** - Interface-based route discovery and registration
- **Multi-client API Support** - Three independent APIs for admin, app, and public clients, freely extensible
- **Snowflake ID** - Supports Redis-based distributed WorkerId allocation
- **Token Authentication** - Reference-token authentication with independent authentication per client
- **RBAC Permissions** - A complete permission system covering users, roles, permissions, and menus
- **MySQL + Redis** - Data persistence and caching support
- **Serilog Logging** - Writes logs to MySQL, with a separate table per day
