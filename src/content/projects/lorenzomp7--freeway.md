---
repo: "lorenzomp7/FreeWay"
name: "FreeWay"
description: "Flutter app (web and Android) for getting around, for everyone and especially people with disabilities: accessible routes for wheelchair, on foot, by car and public transport, voice navigation and community-reported architectural barriers."
readmeQualityOk: true
url: "https://github.com/lorenzomp7/FreeWay"
homepage: "https://lorenzomp7.github.io/FreeWay/"
language: "Dart"
languages: ["Dart"]
languagePcts: [86]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 1
createdAt: "2026-11-16T23:30:33Z"
lastCommitAt: "2026-12-22T12:48:39Z"
lastReleaseAt: "2026-11-27T15:46:30Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 90
undervaluedScore: 54
maintainers: ["lorenzomp7", "claude"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1460688777/bd5896ff-4028-44e5-b5c8-28b025100fa9"
fundingLinks: ["GITHUB:https://github.com/lorenzomp7", "KO_FI:https://ko-fi.com/lorenzomp7", "LIBERAPAY:https://liberapay.com/lorenzomp7", "PATREON:https://patreon.com/LorenzosProjects"]
---

# FreeWay

[Versione italiana](https://github.com/lorenzomp7/FreeWay/blob/HEAD/README.it.md)

FreeWay is a Flutter app (website and Android app) for getting from one place
to another. It is for everyone, and especially for people with disabilities. It
calculates accessible routes for wheelchair, on foot, by car and by public
transport, and collects reports of architectural barriers made by the
community.

## Try it in the browser

[Open FreeWay on GitHub Pages](https://lorenzomp7.github.io/FreeWay/)

When the link is shared, the preview image `assets/social-preview-3.png`
(1280×640, copied to `web/social-preview-3.png` and set in `og:image`) is shown.
The same image has to be uploaded by hand as the repository's "Social preview"
in Settings → General: GitHub does not allow setting it through the API.

The workflow `.github/workflows/pages.yml` publishes the app on GitHub Pages on
every push to the `main` branch. The page checks the published version before
starting the app. It checks again when you return to the tab and every minute
while the tab is visible. If a newer version is available, the page reloads.
The startup files are identified by the commit.
