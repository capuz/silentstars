---
repo: "DAM-CTD-Software/ctdam"
name: "ctdam"
description: "Converting, parsing, processing and plotting Sea-Bird CTD data relying only on python code."
readmeQualityOk: true
url: "https://github.com/DAM-CTD-Software/ctdam"
homepage: "https://dam-ctd-software.github.io/ctdam/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 8
forks: 8
openIssues: 25
closedIssues: 99
watchers: 1
contributors: 8
recentReleases: 0
createdAt: "2026-03-03T13:20:23Z"
lastCommitAt: "2026-12-29T13:51:52Z"
lastReleaseAt: "2026-04-21T13:27:16Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 94
undervaluedScore: 80
maintainers: ["EmilMichels", "Alinajjar9", "aaron-1702"]
openGraphImageUrl: "https://opengraph.githubassets.com/ff8b4da050671a0a362bbc812de856ecea4e1c8a54c1cbc8b82bfd68ad6c8480/DAM-CTD-Software/ctdam"
discussionCount: 0
---

# ctdam

**ctdam** is a Python package designed to standardize and simplify the parsing, processing, and visualization of **Conductivity-Temperature-Depth (CTD) data** from diverse file formats. By converting raw CTD data into a **CF-compliant xarray Dataset**, the package enables seamless integration with the scientific Python ecosystem, leveraging the power of **xarray accessors** for data handling, analysis, and plotting.

## **Key Features**

### **1. Multi-Format Support**

Parse CTD data from a variety of file formats (e.g., `.hex`, `.cnv`, `.asc`, `.SRD`, `.TOB`, `.nc`) into a **consistent, CF-compliant xarray Dataset**. The package abstracts away format-specific quirks, so you can focus on the data.

### **2. CF-Compliant Structure**

Outputs are structured as **xarray Datasets** with:

- Standardized variable names (e.g., `temperature`, `salinity`, `pressure`).
- Metadata (units, long names, coordinates) following **CF (Climate and Forecast) conventions** (e.g. `sea_water_temperature`, `sea_water_practical_salinity`, `sea_water_pressure`).
- Automatic handling of coordinate systems (e.g., depth, scan, time).
