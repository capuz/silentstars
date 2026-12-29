---
repo: "fmtracker/femme"
name: "femme"
description: "small lastfm replacement"
readmeQualityOk: true
url: "https://github.com/fmtracker/femme"
language: "Go"
languages: ["Go"]
languagePcts: [98]
topics: ["fm", "lastfm", "lastfm-api", "fmtracker"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-12-22T06:35:54Z"
lastCommitAt: "2026-12-29T22:54:12Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 100
undervaluedScore: 59
maintainers: ["chikof", "elisiei", "yuzucchii"]
openGraphImageUrl: "https://opengraph.githubassets.com/3e3e5f6af49c6ffdadfc818bf56e4b18a3a14599261e4f7bfad6c4e0b1274c73/fmtracker/femme"
---

# femme

fmtracker's api

## Running

```sh
make dev    # PostgreSQL, migrations, serve and worker; needs devenv
make        # list the other commands
```

On a server, set the variables below and run the parts yourself:

```sh
femme migrate    # apply migrations; serve and worker refuse to start without
femme serve      # HTTP on 127.0.0.1:5882, TLS belongs to a reverse proxy
femme worker     # MusicBrainz metadata, taste and recommendations
```

Or build an image:

```sh
docker build -t femme .
docker run --rm --env-file .env femme migrate
docker run -d --restart unless-stopped --env-file .env -p 127.0.0.1:5882:5882 -v femme:/data femme
docker run -d --restart unless-stopped --env-file .env femme worker
```

Where a host cannot pass an argument, set `FEMME_COMMAND=worker` or `FEMME_COMMAND=migrate` instead.

`.env` holds the variables below as `NAME=value`, without quotes. Inside a container, `127.0.0.1` is the
container itself, so `FEMME_DATABASE_URL` needs an address that reaches PostgreSQL from there.
