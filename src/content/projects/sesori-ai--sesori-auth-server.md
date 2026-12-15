---
repo: "sesori-ai/sesori_auth_server"
name: "sesori_auth_server"
description: "Sesori auth server — sign-in (GitHub, Google, Apple, email) and token issuance for the app and Bridge"
readmeQualityOk: true
url: "https://github.com/sesori-ai/sesori_auth_server"
homepage: "https://sesori.com"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [96]
topics: ["ai-coding", "auth-server", "authentication", "coding-agent", "jwt", "oauth", "oauth2", "open-source", "self-hosted", "typescript"]
stars: 15
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-03-11T08:41:54Z"
lastCommitAt: "2026-12-15T17:00:07Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 87
undervaluedScore: 49
maintainers: ["AlexDochioiu", "stanvladut"]
openGraphImageUrl: "https://opengraph.githubassets.com/fe9e595a2b93d1e2bdf4a33f247c4edbb472c5582318874fd650f3ed2964840c/sesori-ai/sesori_auth_server"
---

# Sesori Auth Server

Authentication service for [Sesori Mobile App](https://github.com/sesori-ai/sesori_mobile). Manages user accounts via social login (GitHub, Google, Apple) and password login, and issues JWT tokens for relay authentication.

## What it does

- **Social login** — GitHub, Google, and Apple OAuth2 with PKCE (Authorization Code flow). Apple native iOS sign-in via id_token verification is also supported.
- **Password login** — Login with email and password for existing admin-provisioned accounts. No registration endpoint; accounts are seeded out-of-band.
- **JWT tokens** — RS256 access + refresh tokens; relay verifies with the public key
- **Token revocation** — revoke all tokens for a user account (used by bridge when account is compromised)

## Tech stack

| Concern    | Choice                            |
| ---------- | --------------------------------- |
| Runtime    | Node.js 26                        |
| Framework  | Fastify                           |
| Validation | Zod (all request/response types)  |
| Database   | MongoDB (official driver, no ODM) |
| JWT        | RS256 asymmetric (jsonwebtoken)   |
| Secrets    | SOPS + age encrypted env files    |
