---
repo: "chen1111-a/hkid-quota-monitor"
name: "hkid-quota-monitor"
description: "Hong Kong ID card appointment quota monitoring dashboard for the Immigration Department's smart ID card: 5-minute-level detection with email/Feishu notifications when slots are released (third-party tool, not official)"
originalDescription: "香港入境处智能身份证预约配额监控看板：5分钟级检测+邮件/飞书放号通知（第三方工具，非官方）"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/chen1111-a/hkid-quota-monitor"
language: "Python"
languages: ["Python", "HTML"]
languagePcts: [71, 28]
stars: 219
forks: 10
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-07-30T04:09:09Z"
lastCommitAt: "2026-12-29T13:51:30Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 24
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/6118982c2998e1cd994f43f144e09ffdb90b411fa7fe9930272078e3bf4555c8/chen1111-a/hkid-quota-monitor"
---

# Hong Kong ID Card Appointment Quota Dashboard

Monitors the smart ID card appointment quota at the six Registration of Persons Offices of the Hong Kong Immigration Department, checking about every 2 minutes, and alerts subscribers via email / Feishu group when slots are released. **A third-party public-interest tool, not an official service of the Immigration Department; it only monitors and sends alerts, and does not perform any grabbing or booking on anyone's behalf.**

## Dashboard Entry

- **Preferred (stable direct access from mainland China):** https://hkid-quota-monitor.pages.dev/
- Backup: https://chen1111-a.github.io/hkid-quota-monitor/
  (access to github.io from mainland China is intermittent; the jsDelivr/raw direct links carry a nosniff header and only display source code, so do not use them as web entry points)
- The complete experience in mainland China without a VPN is **email subscription + Feishu group**. The notification path is fully directly reachable domestically, so slot releases are pushed to your phone immediately, and the dashboard is only an auxiliary tool
