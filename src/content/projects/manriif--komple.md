---
repo: "manriif/komple"
name: "komple"
description: "A Gradle plugin for pulling native toolchains (compilers, SDKs, CLIs) straight into your build.  No system package manager needed."
readmeQualityOk: true
url: "https://github.com/manriif/komple"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [100]
topics: ["built-tools", "c", "cross-compilation", "gradle", "gradle-plugin", "kotlin", "kotlin-multiplatform", "native", "toolchain"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-02-28T16:13:13Z"
lastCommitAt: "2026-12-28T12:15:12Z"
lastReleaseAt: "2026-07-27T13:43:25Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 65
undervaluedScore: 24
maintainers: ["manriif"]
openGraphImageUrl: "https://opengraph.githubassets.com/a4a638e5c1b3639108e876257d137aefed35bb3738e08e38f2a741e504c0d56c/manriif/komple"
fundingLinks: ["GITHUB:https://github.com/manriif", "KO_FI:https://ko-fi.com/manriif"]
---

# Komple

A Gradle plugin that downloads, verifies and installs native development tools, like compilers and
SDKs, and compiles C and C++ projects with them.

```kotlin
// build.gradle.kts of the root project
import komple.project.c.CProject

plugins {
    alias(kompleLibs.plugins.komple)
    alias(kompleLibs.plugins.tool.zig)
}

komple {
    projects {
        register<CProject>("sqlite") {
            headerFile = file("sqlite/sqlite3.h")
            sourceFiles.from(file("sqlite/sqlite3.c"))
        }
    }
}
```

```kotlin
// build.gradle.kts of a module
import komple.platform.Platform
import komple.project.c.CLibraryType

plugins {
    alias(kompleLibs.plugins.komple)
}

// Installs Zig the first time that a task needs the library
val library = komple.projects.sqlite.createLibrary(CLibraryType.Shared, Platform.linuxX64)
```

## Table of contents

- [Why Komple](#why-komple)
- [What it offers](#what-it-offers)
- [Requirements](#requirements)
- [Getting started](#getting-started)
- [Usage](#usage)
- [Project state](#project-state)
- [Modules](#modules)
- [Documentation](#documentation)
- [Contributing](#contributing)
- [License](#license)
