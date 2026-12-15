---
repo: "TCzerny/ha-modbus-manager"
name: "ha-modbus-manager"
description: "Modbus Manager Integration for Home Assistant"
readmeQualityOk: true
url: "https://github.com/TCzerny/ha-modbus-manager"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["home-assistant", "modbus-tcp", "sungrow-battery", "sungrow-homeassistant", "sungrow-inverter", "modbus", "modbus-rtu"]
stars: 58
forks: 20
openIssues: 6
closedIssues: 77
watchers: 3
contributors: 17
recentReleases: 0
createdAt: "2024-12-13T17:18:06Z"
lastCommitAt: "2026-12-15T15:05:15Z"
lastReleaseAt: "2026-02-04T16:02:51Z"
status: "thriving"
tags: ["hidden_gem", "community_hub"]
healthScore: 97
undervaluedScore: 54
maintainers: ["TCzerny", "Styx85", "ianespana"]
openGraphImageUrl: "https://opengraph.githubassets.com/92ddb2bb0ab12b5ecae7089fed896d181fbac6b5aa686c7634ea34ae9eee3362/TCzerny/ha-modbus-manager"
discussionCount: 35
---

# Home Assistant Modbus Manager

> **⚠️ Use at your own risk**
> This integration interacts with real devices and control registers. Please validate behavior in your environment before relying on it in production.

A modular, template-based Modbus Manager for Home Assistant with predefined device templates for popular energy devices.

## 📦 Installation

### Using HACS (Recommended)

1. **Install HACS** (if not already installed):
   - Go to [HACS](https://hacs.xyz/) and follow the installation instructions
   - Restart Home Assistant after installation

2. **Add this repository to HACS**:
   - Open HACS in your Home Assistant sidebar
   - Go to **Integrations**
   - Click the three dots menu (⋮) in the top right
   - Select **Custom repositories**
   - Add repository URL: `https://github.com/TCzerny/ha-modbus-manager`
   - Set category to **Integration**
   - Click **Add**

3. **Install the integration**:
   - Search for "Modbus Manager" in HACS Integrations
   - Click **Install**
   - Restart Home Assistant
