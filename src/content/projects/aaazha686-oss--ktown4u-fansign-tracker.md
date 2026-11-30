---
repo: "aaazha686-oss/ktown4u-fansign-tracker"
name: "ktown4u-fansign-tracker"
description: "Ktown4u Real-time Fansign Sales Cloud Tracking (GitHub Actions)"
originalDescription: "Ktown4u 签售实时销量云端追踪 (GitHub Actions)"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/aaazha686-oss/ktown4u-fansign-tracker"
language: "Python"
languages: ["Python", "HTML"]
languagePcts: [80, 20]
stars: 5
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-06-25T01:52:18Z"
lastCommitAt: "2026-11-30T14:18:17Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 54
maintainers: ["github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/1a5a9076643f85d88ba429d76dd0d97d61b60ffdfa1b35547bb1b59ee9c41fca/aaazha686-oss/ktown4u-fansign-tracker"
---

# Ktown4u Cloud Auto-Scraping (GitHub Actions)

Have GitHub scrape Ktown4u fansign sales in the cloud around the clock, with the data stored in your repository.
Your computer can be offline. When you're online, open the repository to view or download the full history.

## File structure (place as-is in the repository)
```
your-repo/
├─ .github/workflows/track.yml   # Scheduled task (every 5 minutes)
├─ ktown4u_ci.py                 # Scraping script
├─ track_config.json             # Config: which events to track
└─ data/                         # Auto-generated: track_<活动号>.csv
```

## One-time setup (about 5 minutes)

1. **Create a GitHub repository** and choose **Public**.
   > Why public: Actions on public repositories are **free and unlimited**. Private repositories only get 2000 minutes per month, which won't last long.
   > Fansign sales figures are not sensitive data, so making them public is fine.
