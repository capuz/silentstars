---
repo: "gary-archer/oauth.websample2"
name: "oauth.websample2"
description: "Updated SPA and API Code Sample, using OAuth and OpenID Connect"
readmeQualityOk: true
url: "https://github.com/gary-archer/oauth.websample2"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [95]
topics: ["oauth2", "spa", "typescript", "api"]
stars: 23
forks: 8
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2017-10-13T15:40:40Z"
lastCommitAt: "2026-12-29T12:01:49Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 94
undervaluedScore: 64
maintainers: ["gary-archer"]
openGraphImageUrl: "https://opengraph.githubassets.com/bd73408f2e6376bf52e4c81fbe4bf0ec51aac32768da6725ee55f6ab9d0d8c7e/gary-archer/oauth.websample2"
---

# Updated OAuth SPA and API Code Sample

## Overview

An OAuth code sample to extend the [initial code sample](https://github.com/gary-archer/oauth.websample1) with the following behaviors:

- The SPA uses the code flow with a complete application lifecycle.
- The API combines claims-based authorization with finer-grained business permissions.
- The SPA and API both use OAuth user attributes and business user attributes.

## Views

The SPA is a simple UI with some basic navigation between views, to render fictional investment resources.

## Local Development Quick Start

Run the code sample from a terminal on Linux, macOS or Windows (with Git bash).  
The SPA and API use [Real World OAuth Development URLs](https://github.com/gary-archer/oauth.blog/blob/master/public/posts/oauth-infrastructure-setup.mdx) on a local computer.  

### Prerequisites

Your local computer must have the following tools:

- Node.js 26+
- OpenSSL 3+
- Docker and Docker Compose

### Administrator Setup

You must use admin permissions to configure infrastructure before you run the code.  
First, add DNS entries to your `/etc/hosts` file:
