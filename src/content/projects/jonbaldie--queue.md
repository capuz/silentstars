---
repo: "jonbaldie/queue"
name: "queue"
description: "Fast, portable queue server written in Typescript and built with Deno."
readmeQualityOk: true
url: "https://github.com/jonbaldie/queue"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [94]
stars: 7
forks: 2
openIssues: 16
closedIssues: 81
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2022-02-19T09:24:51Z"
lastCommitAt: "2026-12-26T20:45:20Z"
lastReleaseAt: "2026-08-31T18:52:38Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 93
undervaluedScore: 74
maintainers: ["jonbaldie"]
openGraphImageUrl: "https://opengraph.githubassets.com/e160fb9efb34e2dbc395b0599c24d9bb06c564568315d73f54cca08e6d0ef788/jonbaldie/queue"
---

# Queue server

Fast, portable queue server written in Typescript and built with Deno.

## Introduction

This is a fast and easy-to-use FIFO queue server which can run on any platform, and using it is as simple as using two HTTP endpoints.

You can separate your payloads into as many different queues as you like, so your application can use this to enqueue different types of payloads and keep them separated.

It is ideal as a simple, fast work queue, for dispatching time-consuming tasks that your application can run asynchronously. But it is just as useful as a message broker.

## How to install

> **Warning:** Do not use the `jonbaldie/queue` image on Docker Hub or the
> executables this README used to link to. They date from August 2022 and ignore
> `QUEUE_API_TOKEN`, so anyone who can reach the port can use the server. If you
> run one, replace it with a build from this repository. See
> [#228](https://github.com/jonbaldie/queue/issues/228).

Build the server from source. The `QUEUE_API_TOKEN` environment variable is
required, so replace the placeholder with a strong secret.

With Docker:
