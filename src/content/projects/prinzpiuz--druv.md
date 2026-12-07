---
repo: "prinzpiuz/Druv"
name: "Druv"
description: "My HomeLab"
readmeQualityOk: true
url: "https://github.com/prinzpiuz/Druv"
homepage: "https://prinzpiuz.github.io/Druv/"
language: "Python"
languages: ["Python", "Shell"]
languagePcts: [70, 21]
topics: ["homelab", "homelab-automation", "homelab-setup", "homelabbing", "jellyfin", "radarr", "selfhosted", "sonarr"]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2024-08-23T05:27:37Z"
lastCommitAt: "2026-12-07T10:29:15Z"
lastReleaseAt: "2025-12-07T04:39:36Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 81
undervaluedScore: 78
maintainers: ["prinzpiuz", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/0487b717aa6f39054359e5d3c5a661bf7f0d00c2e2d18a12610ce850ed460f26/prinzpiuz/Druv"
---

```
          ____
         |  _ \ _ __ _   ___  __
         | | | | '__| | | \ \ / /
         | |_| | |  | |_| |\ V /
         |____/|_|   \__,_| \_/

          Setup Scripts for a HomeLab
```
---
### How to Run These Services

* Create Environment Files:
   In every service’s folder, copy the example environment file to a new .env file

* Update the .env files and other configs for each service based on your requirements.

* Run the main script to bring all your services down and up smoothly:

    `./down_and_up.sh`

### Image Versions

Every image is pinned to an exact tag. The tags live in [version.env](https://github.com/prinzpiuz/Druv/blob/HEAD/version.env) for the homelab stacks and in [public/version.env](https://github.com/prinzpiuz/Druv/blob/HEAD/public/version.env) for the public stack. Compose files reference them, for example:

```yaml
image: ghcr.io/hotio/radarr:${RADARR_VERSION:?set in version.env}
```

Unlike `.env`, these files are committed, because they hold versions and not secrets.

Compose does not read `version.env` by itself. It auto-loads only `.env` from the project directory, so the version file has to be passed in:
