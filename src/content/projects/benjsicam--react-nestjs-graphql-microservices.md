---
repo: "benjsicam/react-nestjs-graphql-microservices"
name: "react-nestjs-graphql-microservices"
description: "Full stack Web Application built on React + NestJS with GraphQL API and gRPC back-end microservices. Used for learning/trial & boilerplate purposes only."
readmeQualityOk: true
url: "https://github.com/benjsicam/react-nestjs-graphql-microservices"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [96]
stars: 250
forks: 92
openIssues: 0
closedIssues: 0
watchers: 3
contributors: 2
recentReleases: 0
createdAt: "2019-07-24T23:26:10Z"
lastCommitAt: "2026-12-15T10:03:21Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 90
undervaluedScore: 38
maintainers: ["claude", "benjsicam"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/198722399/82861900-9f39-11ea-99e7-df1f179b2b26"
---

# React + NestJS GraphQL Microservices

A full-stack blogging app in one [monorepo](https://monorepo.tools/): a [React](https://react.dev/) web app, a [GraphQL](https://graphql.org/) API gateway and [gRPC](https://grpc.io/) microservices, all in TypeScript and built with the [NestJS](https://nestjs.com/) framework on the back end. It is meant for learning and as a starting point for new projects.

## Features

- **Web app**: a React single-page app built with [Vite](https://vite.dev/): sign up, log in, reset a forgotten password, manage the account, and write, edit and comment on posts, with new posts and comments appearing live.
- **GraphQL API gateway**: a code-first schema served on [Fastify](https://fastify.dev/), with subscriptions over WebSocket, [DataLoader](https://github.com/graphql/dataloader) batching, Prisma-style filtering and sorting, and Relay-style pagination.
- **gRPC microservices**: users, posts, comments and mail, each a NestJS app with its own PostgreSQL database and [Protocol Buffers](https://protobuf.dev/) contracts.
