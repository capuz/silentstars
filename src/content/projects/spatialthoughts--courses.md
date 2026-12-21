---
repo: "spatialthoughts/courses"
name: "courses"
description: "Code and HTML page repository for courses.spatialthoughts.com"
readmeQualityOk: true
url: "https://github.com/spatialthoughts/courses"
language: "Jupyter Notebook"
languages: ["Jupyter Notebook"]
languagePcts: [100]
stars: 66
forks: 27
openIssues: 2
closedIssues: 30
watchers: 5
contributors: 6
recentReleases: 0
createdAt: "2019-10-24T03:45:23Z"
lastCommitAt: "2026-12-21T11:00:45Z"
lastReleaseAt: "2026-08-17T11:32:46Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 98
undervaluedScore: 53
maintainers: ["spatialthoughts"]
openGraphImageUrl: "https://opengraph.githubassets.com/da672115020015b2aadf57eadbda692e517276efbcce4a1e34919c6cc1c22e7d/spatialthoughts/courses"
---

# Spatial Thoughts OpenCourseWare

This repository powers the content at [courses.spatialthoughts.com](https://courses.spatialthoughts.com/)

The site is built with [Hugo](https://gohugo.io/). Every push to `master` builds it and publishes it to GitHub Pages.

## Updating the content

| Folder | Contents |
| ------ | -------- |
| `content/` | One Markdown page per course or guide |
| `code/` | Notebooks, scripts and data for each course |
| `images/` | Images for each course |

1. [Install Hugo](https://gohugo.io/installation/) (extended edition, version 0.155 or later).
2. Run `hugo server` and open [http://localhost:1313](http://localhost:1313).
3. Edit the page in `content/`, or the notebook or script in `code/`. The preview updates when you save.
4. Commit and push to `master`. The site is updated in about two minutes.

Pages read notebooks and scripts straight from `code/`. Hugo shows the outputs saved in a notebook, but does not run it.

The `docs/` folder holds the previous version of the site and is no longer updated.
