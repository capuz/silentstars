---
repo: "InfoTCube/TrainAlgs"
name: "TrainAlgs"
description: "TrainAlgs is new generation of coding problems website."
readmeQualityOk: true
url: "https://github.com/InfoTCube/TrainAlgs"
language: "C#"
languages: ["C#", "TypeScript"]
languagePcts: [55, 27]
topics: ["algorithms", "angular", "asp-net-core", "csharp", "entity-framework", "html", "scss", "tailwindcss", "typescript"]
stars: 9
forks: 0
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2022-04-01T12:06:33Z"
lastCommitAt: "2026-12-28T14:32:06Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 100
undervaluedScore: 65
maintainers: ["InfoTCube"]
openGraphImageUrl: "https://opengraph.githubassets.com/998b2eaff21c5606a00f8e1554d54349955779b4789168b8a5567452329bd34c/InfoTCube/TrainAlgs"
---

# TrainAlgs

## General Info
**TrainAlgs** is website with coding problems. It is distinguished by its appearance and functionality. In the future, the site will support multiple programming languages, contests, detailed user statistics, algorithm wiki, blog, forum, rankings and so on!

## Tech stack

## Running locally
You need the .NET 10 SDK, Node.js and Docker.

```sh
docker compose up -d                                      # RabbitMQ (http://localhost:15672, guest/guest) and Mailpit
docker build -t trainalgs-runner JudgeAPI/Runner          # sandbox image submissions run in (C++, C#, Python)
dotnet run --project API --launch-profile API             # https://localhost:7184
dotnet run --project JudgeAPI                             # judge, start several to judge faster
cd client && npm install && npm start                     # http://localhost:4200
```

The API saves each submission as pending and puts it on the `solutions.pending` queue. A judge runs every test in its own container (no network, read-only, limited CPU, memory and processes) and answers on `solutions.results`. The browser hears about it through SignalR.
