---
repo: "dimitar-grigorov/GarageBuddy"
name: "GarageBuddy"
description: "Open Source Garage Management System"
readmeQualityOk: true
url: "https://github.com/dimitar-grigorov/GarageBuddy"
language: "C#"
languages: ["C#"]
languagePcts: [82]
topics: ["asp", "entity-framework", "workshop"]
stars: 53
forks: 23
openIssues: 1
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2023-07-15T18:50:28Z"
lastCommitAt: "2026-12-29T10:01:27Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 40
maintainers: ["dimitar-grigorov", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/e0e31136e1ae7f5c7530039b640dfbbff7adcd4394b07971ce93358319825109/dimitar-grigorov/GarageBuddy"
---

# GarageBuddy

GarageBuddy is a free, open source program for car repair workshops. It keeps your customers and their cars in one place, and you open it in a browser, on a computer or on a phone.
It runs on your own computer or server, with a database of your own.

It is at an early stage: it does not keep repairs and parts yet, and there is no release. These things work:

- **Customers and their cars**: contacts, registration number, VIN, engine, gearbox and notes.
- **A catalogue** of common car brands and models, which you can change.
- **Accounts** for administrators, managers and mechanics, with different rights.
- **Setup in the browser**, protected by a code from the log of the program.
- **A backup every day**, when it runs with Docker.

The [list of features](https://github.com/dimitar-grigorov/GarageBuddy/blob/HEAD/docs/FEATURES.md) has everything.

## Try it

You need [Docker](https://www.docker.com/get-started) 25 or newer with Compose 2.24 or newer, and [git](https://git-scm.com/downloads).

```bash
git clone https://github.com/dimitar-grigorov/GarageBuddy
cd GarageBuddy
docker compose up -d --build --wait
docker compose logs app
```
