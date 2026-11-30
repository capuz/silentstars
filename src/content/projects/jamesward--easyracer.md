---
repo: "jamesward/easyracer"
name: "easyracer"
description: "A series of obstacle courses as a way to compare how different languages and frameworks handle structured concurrency"
readmeQualityOk: true
url: "https://github.com/jamesward/easyracer"
language: "Shell"
languages: ["Shell", "Batchfile"]
languagePcts: [26, 25]
stars: 286
forks: 40
openIssues: 2
closedIssues: 1
watchers: 3
contributors: 17
recentReleases: 0
createdAt: "2022-11-14T15:58:48Z"
lastCommitAt: "2026-11-30T19:30:40Z"
status: "thriving"
tags: []
healthScore: 86
undervaluedScore: 34
maintainers: ["tonivade", "jamesward", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/9e71a76751035bdad4c89c459ad046c2350a70fcd9a45c7623dd660a46fc6d95/jamesward/easyracer"
discussionCount: 0
---

Easy Racer
----------

A series of obstacle courses as a way to compare how different languages and frameworks handle structured concurrency, including:
 - loser cancellation
 - resource management
 - efficient thread utilization (i.e. reactive, non-blocking)
 - explicit timeouts
 - errors causing a race loss

A scenario server validates the implementations of 12 scenarios:

1. Race 2 concurrent requests
    ```
    GET /1
    ```
    The winner returns a 200 response with a body containing `right`

2. Race 2 concurrent requests, where one produces a connection error
    ```
    GET /2
    ```
    The winner returns a 200 response with a body containing `right`

3. Race 10,000 concurrent requests, where one produces a connection error
    ```
    GET /3
    ```
    The winner returns a 200 response with a body containing `right`

4. Race 2 concurrent requests but 1 of them should have a 1 second timeout
    ```
    GET /4
    ```
    The winner returns a 200 response with a body containing `right`

5. Race 2 concurrent requests where a non-200 response is a loser
    ```
    GET /5
    ```
    The winner returns a 200 response with a body containing `right`
