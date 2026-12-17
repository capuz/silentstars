---
repo: "trcyberoptic/hoval-connect-api"
name: "hoval-connect-api"
description: "Home Assistant integration for Hoval Connect (HACS) — control heating (HK) and ventilation (HV) via the Hoval IoT cloud API"
readmeQualityOk: true
url: "https://github.com/trcyberoptic/hoval-connect-api"
homepage: "https://github.com/trcyberoptic/hoval-connect-api#home-assistant-integration"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["hacs", "home-assistant-custom-component", "homeassistant", "hoval", "hvac", "azure-iot-hub", "climate-control", "heating", "home-automation", "iot"]
stars: 9
forks: 4
openIssues: 1
closedIssues: 7
watchers: 3
contributors: 5
recentReleases: 0
createdAt: "2026-02-10T12:26:43Z"
lastCommitAt: "2026-12-17T11:23:51Z"
lastReleaseAt: "2026-02-14T21:12:21Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 94
undervaluedScore: 70
maintainers: ["trcyberoptic", "claude", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/5670d8a2079b73a2c805b61fc6944ae072cddb20d8a69ebecb1bbe560d3aa4a6/trcyberoptic/hoval-connect-api"
---

# Hoval Connect API – Unofficial Documentation & Home Assistant Integration

Reverse-engineered API documentation for the **Hoval Connect** IoT platform (used by Hoval heating/ventilation systems), plus a **Home Assistant custom integration** (HACS-compatible).

> ⚠️ **Unofficial.** Not affiliated with Hoval. Use at your own risk. API may change without notice.

What changed in each release: see the [changelog](https://github.com/trcyberoptic/hoval-connect-api/blob/HEAD/CHANGELOG.md).

> **Successor to [Hoval-GatewayV2-CANBUS-MQTT](https://github.com/trcyberoptic/Hoval-GatewayV2-CANBUS-MQTT).** This cloud-based integration requires no additional hardware — just your Hoval Connect credentials. The previous project used CAN bus + MQTT via a physical gateway connection.

## Home Assistant Integration

### Installation (HACS)

1. In HACS, go to **Integrations** → **Custom repositories**
2. Add `https://github.com/trcyberoptic/hoval-connect-api` as an **Integration**
3. Install **Hoval Connect**
4. Restart Home Assistant
5. Go to **Settings** → **Integrations** → **Add Integration** → search **Hoval Connect**
6. Enter your Hoval Connect email and password
