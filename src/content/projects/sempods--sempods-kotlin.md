---
repo: "sempods/sempods-kotlin"
name: "sempods-kotlin"
description: "sempods reference implementation for the JVM — pod server, identity service, hosted MCP, clients"
readmeQualityOk: true
url: "https://github.com/sempods/sempods-kotlin"
homepage: "https://www.sempods.org"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [98]
topics: ["data-sovereignty", "decentralized", "json-ld", "jvm", "knowledge-graph", "kotlin", "linked-data", "mcp", "model-context-protocol", "oauth2"]
stars: 9
forks: 1
openIssues: 61
closedIssues: 155
watchers: 0
contributors: 3
recentReleases: 1
createdAt: "2026-08-23T11:19:10Z"
lastCommitAt: "2026-11-30T12:36:01Z"
lastReleaseAt: "2026-09-30T05:48:54Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 93
undervaluedScore: 55
maintainers: ["haed", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1343688536/3270ec8b-0fc8-489e-95eb-58a877c32641"
discussionCount: 2
---

# sempods

**Your data should belong to you.**

Today your photos belong to a photo app, your messages to a messenger, your notes to a note
app, your AI conversations to whoever runs the assistant. You are the tenant; the app is the
landlord.

A **pod** inverts that. It is a data space you host, addressed over HTTP, holding structured
linked data. Apps and agents come to your data instead of keeping copies of it, and you decide
who may read or write what — and can change your mind without losing anything.

This repository provides Kotlin/JVM building blocks and the **reference implementation** of
[sempods-spec](https://github.com/sempods/sempods-spec). It combines HTTP, RDF, SPARQL, OAuth/OIDC
and MCP with context-based permissions. The specification defines the protocol; this repository
provides the services and clients.

## What a pod is, in five points

1. **Resources are HTTP URIs.** `https://example.org/alice/events/summer-party` is both the
   identifier and the address. Dereference it and you get RDF — JSON-LD by default, other
   serializations by content negotiation.
