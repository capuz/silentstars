---
repo: "aaazha686-oss/ktown4u-fansign-tracker"
name: "ktown4u-fansign-tracker"
description: "Ktown4u Live Fansign Sales Cloud Tracker (GitHub Actions)"
originalDescription: "Ktown4u 签售实时销量云端追踪 (GitHub Actions)"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/aaazha686-oss/ktown4u-fansign-tracker"
language: "Python"
languages: ["Python", "HTML"]
languagePcts: [80, 20]
stars: 5
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-06-25T01:52:18Z"
lastCommitAt: "2026-12-10T18:50:04Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 57
maintainers: ["github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/1a5a9076643f85d88ba429d76dd0d97d61b60ffdfa1b35547bb1b59ee9c41fca/aaazha686-oss/ktown4u-fansign-tracker"
---

# Ktown4u Cloud Auto-Fetch (GitHub Actions)

Let GitHub fetch Ktown4u fansign sales automatically in the cloud around the clock, storing the data in your repository.
If your computer goes offline, that's fine. Whenever you have internet access, open the repository to view or download the full history.

## File structure (place as-is in your repository)
```
your-repo/
├─ .github/workflows/track.yml   # scheduled job (every 5 minutes)
├─ ktown4u_ci.py                 # scraping script
├─ track_config.json             # config: which events to track
└─ data/                         # auto-generated: track_<活动号>.csv
```

## One-time setup (about 5 minutes)

1. **Create a GitHub repository** and choose **Public**.
   > Why public: Actions on public repositories are **free with unlimited minutes**. Private repositories only get 2000 minutes per month, which won't last long.
   > Fansign sales numbers aren't sensitive data, so making them public is fine.
