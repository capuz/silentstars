---
repo: "chen1111-a/hkid-quota-monitor"
name: "hkid-quota-monitor"
description: "Hong Kong ID card appointment quota monitoring dashboard: 5-minute-level checks + email/Feishu slot-release notifications (third-party tool, not official)"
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
lastCommitAt: "2026-12-20T14:53:33Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 24
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/6118982c2998e1cd994f43f144e09ffdb90b411fa7fe9930272078e3bf4555c8/chen1111-a/hkid-quota-monitor"
---

# Hong Kong ID Card Appointment Quota Dashboard

Monitors the smart ID card appointment quotas at the six Hong Kong Immigration Department registration offices. Checks roughly every 2 minutes, and when slots are released, notifies subscribers via email / Feishu group.
**A third-party public-interest tool, not an official Immigration Department service. It only monitors and sends alerts, and does not grab or book appointments on anyone's behalf.**

## Dashboard entry

- **Preferred (stable direct access from mainland China):** https://hkid-quota-monitor.pages.dev/
- Backup: https://chen1111-a.github.io/hkid-quota-monitor/
  (access to github.io from mainland China is intermittent; jsDelivr/raw direct links carry a nosniff header and only display source code, so do not use them as web entry points)
- For the full experience in mainland China without circumventing internet censorship, use **email subscription + Feishu group**. The notification path is entirely domestic and direct, pushing slot releases to your phone immediately; the dashboard is only a supplement.
