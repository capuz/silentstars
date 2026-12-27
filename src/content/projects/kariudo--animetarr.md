---
repo: "kariudo/animetarr"
name: "animetarr"
description: "View scheduled anime releases with details and add them to Sonarr."
readmeQualityOk: true
url: "https://github.com/kariudo/animetarr"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [94]
topics: ["sonarr", "anime", "tvdb", "nodejs", "expressjs", "hacktoberfest"]
stars: 8
forks: 1
openIssues: 2
closedIssues: 4
watchers: 5
contributors: 1
recentReleases: 0
createdAt: "2021-07-06T14:04:34Z"
lastCommitAt: "2026-12-27T18:11:38Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "funded"]
healthScore: 92
undervaluedScore: 51
maintainers: ["kariudo"]
openGraphImageUrl: "https://opengraph.githubassets.com/f3e9f910d8eb88f762ab8d2319ba09e29e79fd809394b83047fb760674265e1d/kariudo/animetarr"
fundingLinks: ["KO_FI:https://ko-fi.com/kariudo", "CUSTOM:buymeacoffee.com/kariudo"]
---

# 😼Animetarr

---

Pronoucned [ˈanimādər] like "Animator", you can query scheduled or historical anime releases and add them to your Sonarr instance. This project was created for my own needs to assure correct matched and mapping of media flowing into my Plex instance from Sonarr by prematching new series against TheTVDB database.

## Screenshot

## Usage (Docker)

Animetarr is available as a docker image and published to Docker Hub: `kariudo/animetarr:latest`, you will need to provide the required environment variables though.

```shell
$ docker run --name animetarr\
    -p 3000:3000/tcp \
    -e API_PORT=3000 \
    -e SONARR_API_BASE_URL="https://sonarr.home.host.local/api/v3" \
    -e SONARR_API_KEY="YOURSONARRAPIKEY" \
    -e SONARR_QUALITY_PROFILE_ID=3 \
    -e SONARR_BASE_PATH="/downloads/anime/"\
    -e PASSWORD="aLittleS3curity"\
    -d kariudo/animetarr:latest
```

`TVDB_API_KEY` is optional; add `-e TVDB_API_KEY="YOURTVDBKEY"` only if you want to use your own key (see [TVDB API key](#tvdb-api-key)).
