---
repo: "skillmaker-dev/ZitadelSDKDotnet"
name: "ZitadelSDKDotnet"
description: "A comprehensive ASP.NET Core SDK for integrating with ZITADEL, featuring centralized gRPC client management, flexible authentication methods for your APIs, and a clean, fluent builder API for configuration."
readmeQualityOk: true
url: "https://github.com/skillmaker-dev/ZitadelSDKDotnet"
language: "C#"
languages: ["C#"]
languagePcts: [100]
topics: ["asp-net-core", "auth", "identity-provider", "sdk", "zitadel"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2025-10-26T12:35:28Z"
lastCommitAt: "2026-12-25T10:53:58Z"
lastReleaseAt: "2026-09-05T17:12:20Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 73
undervaluedScore: 46
maintainers: ["skillmaker-dev"]
openGraphImageUrl: "https://opengraph.githubassets.com/2dc0773a0fe30a4e0a8fa955e821b2e5d0296060b1077cdad3268e5f15125179/skillmaker-dev/ZitadelSDKDotnet"
---

# ZITADEL SDK for ASP.NET Core

A comprehensive ASP.NET Core SDK for integrating with ZITADEL, featuring centralized gRPC client management, flexible authentication methods for your APIs, and a clean, fluent builder API for configuration.

⚠️ **Note**: This SDK was developed with the help of AI, It may contain mistakes, however, it is always scanned for security vulnerabilities and bugs.

## 🌟 Features

- **Fluent Builder API**: Clean, intuitive configuration for the SDK's gRPC clients using `.WithJwtAuth()` and `.WithPatAuth()`.
- **Centralized gRPC Client Management**: Automatic authentication and lifetime management for ZITADEL's gRPC clients.
- **Multiple Authentication Methods**: Supports JWT Profile (recommended for production) and Personal Access Tokens (for development).
- **API Authentication Handlers**: Includes handlers for **OAuth2 Introspection** (for JWT and opaque tokens) and standard **JWT Bearer** validation to secure your web APIs.
- **Strongly-Typed Client Accessors**: Easy, dependency-injectable access to Admin, Auth, Management, Settings, System, and more services.
