---
repo: "Xaloqi/EDS"
name: "EDS"
description: "ISO 14229 UDS diagnostics stack for Zephyr and FreeRTOS. YAML-configured. ASIL-B-oriented architecture. DoIP + CAN."
readmeQualityOk: true
url: "https://github.com/Xaloqi/EDS"
homepage: "https://xaloqi.com"
language: "C"
languages: ["C"]
languagePcts: [77]
topics: ["automotive", "diagnostics", "doip", "embedded", "freertos", "iso14229", "uds", "zephyr"]
stars: 19
forks: 6
openIssues: 12
closedIssues: 355
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-04-28T06:42:54Z"
lastCommitAt: "2026-12-22T08:52:03Z"
lastReleaseAt: "2026-08-29T13:31:18Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 57
maintainers: ["Xaloqi"]
openGraphImageUrl: "https://opengraph.githubassets.com/9e0af289d65214eec23d5f4a1c5b356d074e5d7f6a2ff6a594e39d6cb726141d/Xaloqi/EDS"
discussionCount: 1
---

# Xaloqi EDS
# Xaloqi Embedded Diagnostics Suite

Software Bill of Materials: [sbom.json](https://github.com/Xaloqi/EDS/blob/HEAD/sbom.json) (CycloneDX 1.4)

**UDS without AUTOSAR — production-grade ISO 14229 diagnostics for Zephyr RTOS and FreeRTOS, configured in YAML, generated in seconds.**

No AUTOSAR Classic RTE/COM stack to adopt just to get session control,
security access, and DTC handling. Describe your DIDs and DTCs once. Get ISO 14229-compliant C code, ASIL-B-oriented safety wrappers, a full pytest suite, and CANoe CAPL scripts — all from a single `diagnostics_config.yaml`. No boilerplate. No hand-rolled session logic. Runs on `native_sim` in CI and on real CAN hardware the same day.

---

## See it run — no license required

Clone the repo, build the committed `basic_ecu` example, run it under
Zephyr's `native_sim`. No CAN hardware, no commercial license:
