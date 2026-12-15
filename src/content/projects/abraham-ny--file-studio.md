---
repo: "abraham-ny/File-Studio"
name: "File-Studio"
description: "Advanced file manager"
readmeQualityOk: true
url: "https://github.com/abraham-ny/File-Studio"
homepage: "https://abraham-ny.netlify.app"
language: "Java"
languages: ["Java"]
languagePcts: [88]
topics: ["files", "java", "javafx", "tools", "windows", "apache-commons", "bulk-rename-files", "organize-files", "tree", "inno-setup"]
stars: 14
forks: 0
openIssues: 2
closedIssues: 5
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2024-04-29T10:16:36Z"
lastCommitAt: "2026-12-15T23:40:36Z"
lastReleaseAt: "2024-10-18T11:01:30Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem"]
healthScore: 74
undervaluedScore: 37
maintainers: ["abraham-ny", "claude"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/793490454/a5e724c3-7c6a-479b-8bc9-f4198c17482a"
discussionCount: 8
---

# FileStudio v3

Rewrite of [File-Studio](https://github.com/abraham-ny/File-Studio) as a desktop shell plus independent modules. **Current state: Phase 5.** Seven tool modules are tested on Linux and Disk Tools is built for Windows (untested), together with the Watch List, Ignore List, a dashboard and popup notifications.

## Requirements

- A JDK 21 or newer that includes JavaFX. Intended runtime: BellSoft Liberica **Full** JDK 25 (not yet verified).
- Go 1.24 or newer, to build the workers.

## Build and run

```
java Build.java deps      # once: downloads libraries from Maven Central
java Build.java run
java Build.java run-dev   # also shows the Demo Worker (File Tools)
java Build.java test      # Java and Go tests, including the Java worker's tests
java Build.java package   # native app image in out/package (needs JavaFX jmods)
```

With a JDK that lacks JavaFX, add `-Djavafx.path=DIR` before `Build.java`. On Debian/Ubuntu: `apt install openjfx`, then `-Djavafx.path=/usr/share/java`.

UI tests need a display (`xvfb-run -a` on a headless Linux machine) and are skipped on Linux without one. `-Dfilestudio.screenshots=DIR` saves screenshots.
