---
repo: "IPS-Hosting/game-images"
name: "game-images"
description: "Docker images for several game servers."
readmeQualityOk: true
url: "https://github.com/IPS-Hosting/game-images"
language: "Go"
languages: ["Go"]
languagePcts: [94]
topics: ["altv", "ark", "arma3", "csgo", "gmod", "rust", "scpsl", "valheim", "eco", "projectzomboid"]
stars: 51
forks: 8
openIssues: 5
closedIssues: 16
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2021-04-02T13:58:21Z"
lastCommitAt: "2026-12-28T14:30:07Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 92
undervaluedScore: 52
maintainers: ["P4sca1", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/a751a0a8fa795249fa54b2783a12e3acb0e4d042a497fa47227c61b18fd7e09e/IPS-Hosting/game-images"
---

# game-images

Docker images of game servers, one per game: `ipshosting/<short>`. Each image installs its game server on the
first start, keeps all data in one volume and is configured with environment variables, so one `docker run` is
enough:

```sh
docker run -d -it --name valheim -p 2456-2457:2456-2457/udp -v valheim-data:/home/ips-hosting \
  -e NAME="My server" -e PASSWORD="secret12" --stop-timeout 35 ipshosting/valheim
```

`docker stop` stops the server gracefully. The README of each game lists its settings, ports and a Docker Compose example.

These images run the game servers of [IPS Hosting](https://www.ips-hosting.com/), a German game server hosting
provider. Feel free to use them for your own servers. PRs are welcome!
