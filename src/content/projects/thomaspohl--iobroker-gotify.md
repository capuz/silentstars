---
repo: "ThomasPohl/ioBroker.gotify"
name: "ioBroker.gotify"
description: "Use gotify to receive notifications from ioBroker"
readmeQualityOk: true
url: "https://github.com/ThomasPohl/ioBroker.gotify"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [60, 39]
topics: ["iobroker", "gotify"]
stars: 8
forks: 4
openIssues: 4
closedIssues: 41
watchers: 1
contributors: 2
recentReleases: 2
createdAt: "2021-03-14T07:03:47Z"
lastCommitAt: "2026-12-08T13:44:28Z"
lastReleaseAt: "2026-10-25T06:55:52Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 95
undervaluedScore: 86
maintainers: ["dependabot[bot]", "github-actions[bot]", "ThomasPohl"]
openGraphImageUrl: "https://opengraph.githubassets.com/789bf670100687f21e2ff39735192c5bac1ef2cfd4a07c6e75450376ce28af97/ThomasPohl/ioBroker.gotify"
---

# ioBroker.gotify

**Tests:** [](https://github.com/ThomasPohl/ioBroker.gotify/actions/workflows/test-and-release.yml)

## gotify adapter for ioBroker

Send push notifications from [ioBroker](https://iobroker.net/) to [Gotify](https://gotify.net/)

## Changelog

### **WORK IN PROGRESS**

- (Thomas Pohl) Blockly now sends the priority "minimum" (0) instead of falling back to the application default
- (Thomas Pohl) Notification-manager messages no longer contain leading whitespace
- (Thomas Pohl) The token is shown as a password field in the instance settings
- (Thomas Pohl) Documentation updated

### 0.6.1 (2026-10-25)

- (Thomas Pohl) Fix Blockly generator registration for compatibility with current Blockly versions

### 0.6.0 (2026-09-29)

- (Thomas Pohl) Adapter requires node.js >= 22 now
- (Thomas Pohl) Check the Gotify health endpoint on startup before marking the adapter connected
- (Thomas Pohl) Send tokens through the authentication header instead of exposing them in request URLs
- (Thomas Pohl) Report actual send results and expose the last successful send and sanitized error
