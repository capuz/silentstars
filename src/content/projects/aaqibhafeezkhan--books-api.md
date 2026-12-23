---
repo: "Aaqibhafeezkhan/Books-API"
name: "Books-API"
description: "Spring Boot REST API for searching and discovering books using the Open Library API, with filtering, pagination, and interactive API documentation."
readmeQualityOk: true
url: "https://github.com/Aaqibhafeezkhan/Books-API"
language: "Java"
languages: ["Java", "CSS"]
languagePcts: [49, 21]
topics: ["api", "backend", "books", "books-searching-app", "java", "maven", "open-library", "open-library-api", "openapi", "rest-api"]
stars: 28
forks: 0
openIssues: 14
closedIssues: 4
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-08-27T20:54:45Z"
lastCommitAt: "2026-12-23T10:42:31Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "under_pressure"]
healthScore: 60
undervaluedScore: 4
maintainers: ["Aaqibhafeezkhan"]
openGraphImageUrl: "https://opengraph.githubassets.com/c3c3e18ea9dcb19da6bc01505dd28987177a0ddac4d35db6bc3a3e0c6460ac16/Aaqibhafeezkhan/Books-API"
---

# Books-API

A Java 17 and Spring Boot REST API for searching and discovering books through the [Open Library Search API](https://openlibrary.org/developers/api). It includes title and field-based search, pagination, in-process caching, OpenAPI documentation, and a small browser-based API playground.

## What it provides

- Search Open Library by query, author, subject, or ISBN.
- Paginated results with a consistent response model.
- In-process response caching with configurable expiry and capacity.
- Upstream timeout configuration and standardized upstream error responses.
- Swagger UI and an OpenAPI JSON document through Springdoc.
- A browser playground served by the Spring Boot application.

## Architecture

A search request follows this path:
