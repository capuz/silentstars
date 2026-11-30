---
repo: "Metroscope-dev/metroscope-modeling-library"
name: "metroscope-modeling-library"
description: "Modelica library to build physical models of nuclear and combined cycle gas power plants. Based on ThermoSysPro library"
readmeQualityOk: true
url: "https://github.com/Metroscope-dev/metroscope-modeling-library"
homepage: "https://www.metroscope.tech/"
language: "Modelica"
languages: ["Modelica"]
languagePcts: [100]
topics: ["ccgt", "nuclear", "physical-modeling", "thermodynamics"]
stars: 38
forks: 2
openIssues: 65
closedIssues: 202
watchers: 2
contributors: 18
recentReleases: 0
createdAt: "2021-04-12T13:43:48Z"
lastCommitAt: "2026-11-30T12:38:12Z"
lastReleaseAt: "2022-12-28T13:41:34Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 84
undervaluedScore: 46
maintainers: ["hadrienp-met", "nabily-met", "edwing-met"]
openGraphImageUrl: "https://opengraph.githubassets.com/da296084ce6cb4836e0887a5a2ee01c7492b4a3532e1a86cbf710b8640bf783a/Metroscope-dev/metroscope-modeling-library"
---

# <img src="https://github.com/Metroscope-dev/metroscope-modeling-library/assets/97044708/e44434a7-5f0b-42c9-8800-a31d99fb7b7d" height="30"> Metroscope Modeling Library 

## 📃 Content

 The Metroscope Modeling Library contains modelica modules for industrial components such as pumps, turbines, heat exchangers, to build steady-state digital twins of industrial process. The associated documentation contains explanation of the library equations. 

## 🏗️ Usage

- When creating a Digital Twin you should only use official releases of `Metroscope Modeling Library`. Official releases can be downloaded from [here](https://github.com/Metroscope-dev/metroscope-modeling-library/releases).
- In your model, you should add a line in `annotation`, containing the following : `uses(MetroscopeModelingLibrary(version(="4.1.0"))` in which you replace the version number (`"4.1.0"`) by the one you use. That way you will get a warning if you use your model with a wrong version of the library.
- If you need additionnal features, please ask for them using [issues](https://github.com/Metroscope-dev/metroscope-modeling-library/issues)
