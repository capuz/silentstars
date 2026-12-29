---
repo: "gary-archer/oauth.apisample.javaspringboot"
name: "oauth.apisample.javaspringboot"
description: "Final OAuth secured Java API Code Sample"
readmeQualityOk: true
url: "https://github.com/gary-archer/oauth.apisample.javaspringboot"
language: "Java"
languages: ["Java"]
languagePcts: [95]
topics: ["api", "java", "oauth2", "spring"]
stars: 20
forks: 4
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2018-10-12T12:37:46Z"
lastCommitAt: "2026-12-29T14:34:54Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 82
undervaluedScore: 43
maintainers: ["gary-archer"]
openGraphImageUrl: "https://opengraph.githubassets.com/86b3fa88cc8343df979815945e9a10dbf8f026c812e20c9efd55b1c7a945fd28/gary-archer/oauth.apisample.javaspringboot"
---

# Final Java Spring Boot API

The final OAuth secured Java API code sample, which returns mock `investments` data:

- The API takes finer control over claims-based authorization to enable security with good manageability.
- The API uses structured logging and log aggregation, for the best supportability.

### API Behaviors

The API can run as part of an OAuth end-to-end setup, to serve my blog's frontend clients.\
Running the API in this manner forces it to be consumer-focused to its clients:

The API uses productive test-driven development and mocks the authorization server.  
Tests send user-level access tokens to the API to verify all security conditions.  

The API also writes structured JSON technical support and audit logs.  
The logs include identity attributes from OAuth JWT access tokens.  

## Local Development Quick Start

Run the code sample from a terminal on Linux, macOS or Windows (with Git bash).  
The API uses [Real World OAuth Development URLs](https://github.com/gary-archer/oauth.blog/blob/master/public/posts/oauth-infrastructure-setup.mdx) on a local computer.    

### Prerequisites

Your local computer must have the following tools:
