---
repo: "new-usemame/Calibre-Web-NextGen"
name: "Calibre-Web-NextGen"
description: "Self-hosted Calibre ebook library for browsers and e-readers, with automatic imports, Kobo and KOReader sync, and OPDS. A community continuation of Calibre-Web-Automated."
readmeQualityOk: true
url: "https://github.com/new-usemame/Calibre-Web-NextGen"
homepage: "https://wiki.calibrewebnextgen.com/"
language: "Python"
languages: ["Python"]
languagePcts: [57]
topics: ["calibre", "calibre-plugin", "calibre-server", "calibre-web", "calibre-web-automated", "calibreweb", "docker", "ebook-library", "kobo", "koreader"]
stars: 392
forks: 92
openIssues: 249
closedIssues: 751
watchers: 2
contributors: 160
recentReleases: 0
createdAt: "2026-05-02T03:14:55Z"
lastCommitAt: "2026-12-09T17:13:41Z"
lastReleaseAt: "2026-05-04T21:40:23Z"
status: "thriving"
tags: ["funded", "community_hub"]
healthScore: 94
undervaluedScore: 29
maintainers: ["new-usemame", "sgreadly", "aakashsethi20"]
openGraphImageUrl: "https://opengraph.githubassets.com/990d44905811f432faad7ec374cec7ca2b1018151b5c6a556c76960b004fe0e5/new-usemame/Calibre-Web-NextGen"
fundingLinks: ["GITHUB:https://github.com/new-usemame", "KO_FI:https://ko-fi.com/calibrewebnextgen"]
discussionCount: 26
---

Calibre-Web-NextGen (CWNG) is a self-hosted ebook library you use from a browser, an e-reader or any OPDS app. It's built on [Calibre-Web-Automated](https://github.com/crocodilestick/Calibre-Web-Automated) (CWA) and works as a drop-in replacement for its Docker image. Community fixes and new features ship in frequent releases.

---

## Switch from upstream CWA

Stop CWA and back up its mounted config, Calibre library, and any ingest files you want to keep. Save the original Compose file with the backup. Record the running CWA image digest or save a local copy of that image so you can restore the same build later.

Change one line in your compose file:

```diff
- image: crocodilestick/calibre-web-automated:latest
+ image: ghcr.io/new-usemame/calibre-web-nextgen:latest
```

Then pull and recreate the container:

```bash
docker compose pull && docker compose up -d
```

Your library, settings, users, OAuth tokens and KOReader sync state live in your mounted volumes and carry over. NextGen applies database migrations to those volumes on startup.
