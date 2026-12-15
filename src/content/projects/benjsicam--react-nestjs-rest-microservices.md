---
repo: "benjsicam/react-nestjs-rest-microservices"
name: "react-nestjs-rest-microservices"
description: "Full stack Web Application built on React + NestJS with REST API and gRPC back-end microservices. Used for learning/trial & boilerplate purposes only."
readmeQualityOk: true
url: "https://github.com/benjsicam/react-nestjs-rest-microservices"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [96]
stars: 464
forks: 118
openIssues: 0
closedIssues: 1
watchers: 15
contributors: 2
recentReleases: 0
createdAt: "2020-02-09T04:34:51Z"
lastCommitAt: "2026-12-15T10:04:03Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 100
undervaluedScore: 28
maintainers: ["claude", "benjsicam"]
openGraphImageUrl: "https://opengraph.githubassets.com/985b0131920ebc8ae78d81e317efe200ed05adf1f6534e82eff0f1974e361e8c/benjsicam/react-nestjs-rest-microservices"
---

# React + NestJS REST Microservices

A full-stack blogging app in one [monorepo](https://monorepo.tools/): a [React](https://react.dev/) web app, a REST API gateway with an [OpenAPI](https://www.openapis.org/) document generated from its code, and [gRPC](https://grpc.io/) microservices, all in TypeScript and built with the [NestJS](https://nestjs.com/) framework on the back end. It is meant for learning and as a starting point for new projects.

## Features

- **Web app**: a React single-page app built with [Vite](https://vite.dev/): sign up, log in, reset a forgotten password, manage the account, and write, edit and comment on posts, with new posts and comments appearing live.
- **REST API gateway**: code first on [Fastify](https://fastify.dev/): the controllers and DTOs are the single source of the request validation and the [OpenAPI](https://www.openapis.org/) document (Swagger UI included), with live updates over server-sent events, embedding of related records with one lookup per page, Prisma-style filtering and sorting, and cursor pagination.
