---
repo: "GANGMU-SBOM/gangmu"
name: "gangmu"
description: "Generate a CycloneDX or SPDX SBOM for embedded C/C++ firmware from the build's compile database and linker map."
originalDescription: "Generate a CycloneDX or SPDX SBOM for embedded C/C++ firmware from the build's compile database and linker map."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/GANGMU-SBOM/gangmu"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["c", "cra", "embedded-c", "nvd", "sbom", "security", "chip", "cyclonedx", "esp-idf", "firmware"]
stars: 11
forks: 3
openIssues: 1
closedIssues: 6
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-05T15:20:05Z"
lastCommitAt: "2026-11-30T12:39:48Z"
lastReleaseAt: "2026-10-20T13:23:49Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 96
undervaluedScore: 59
maintainers: ["claude", "GANGMU-SBOM"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1405972258/ca18c231-f4ed-4504-a29a-d8e5c5596952"
---

# Gangmu (纲目): Embedded Firmware SBOM and CRA Compliance Tool

**A build-time SBOM tool for embedded C/C++, paired with a community-maintained rule library for identifying chip SDK components.**

It identifies open-source components that chip vendors have renamed, modified, or statically linked (including domestic Chinese chip SDKs and national cryptography libraries). It generates CycloneDX / SPDX software bills of materials and VEX, checks against a self-assessment for the EU Cyber Resilience Act (CRA), and drafts vulnerability reporting materials for the CRA and the MIIT. The same engine can also list the cryptographic algorithms in firmware (CBOM, with a post-quantum migration summary) and machine learning models (AIBOM).
