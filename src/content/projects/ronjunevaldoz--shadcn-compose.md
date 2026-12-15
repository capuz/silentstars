---
repo: "ronjunevaldoz/shadcn-compose"
name: "shadcn-compose"
description: "shadcn/ui for Compose Multiplatform — 70+ customizable components for Android, iOS, Desktop, and Web."
readmeQualityOk: true
url: "https://github.com/ronjunevaldoz/shadcn-compose"
homepage: "https://ronjunevaldoz.github.io/shadcn-compose/"
language: "Kotlin"
languages: ["Kotlin", "Python"]
languagePcts: [59, 40]
stars: 9
forks: 0
openIssues: 2
closedIssues: 4
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-07-08T13:04:26Z"
lastCommitAt: "2026-12-15T09:51:41Z"
lastReleaseAt: "2026-09-29T16:49:14Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 86
undervaluedScore: 28
maintainers: ["ronjunevaldoz"]
openGraphImageUrl: "https://opengraph.githubassets.com/41f32f2525e2f4678ad8df62dc81131f26cb7c74227cb9840e15418661d34b21/ronjunevaldoz/shadcn-compose"
---

# shadcn-compose

**shadcn-compose** is a [shadcn/ui](https://ui.shadcn.com)-inspired component library for **Compose Multiplatform** (Android, iOS, Desktop, and Web). 

Features 70+ components built on token-based theming with zero Material dependencies.

[Live Demo](https://ronjunevaldoz.github.io/shadcn-compose/) | [Component Catalog](https://github.com/ronjunevaldoz/shadcn-compose/blob/HEAD/docs/components.md)

---

## Quick Start

### 1. Add Dependency

```toml
# gradle/libs.versions.toml
[versions]
shadcn-compose = "0.2.9"

[libraries]
shadcn-compose = { module = "io.github.ronjunevaldoz:shadcn-compose", version.ref = "shadcn-compose" }
```

```kotlin
// build.gradle.kts
kotlin {
    sourceSets {
        commonMain.dependencies {
            implementation(libs.shadcn.compose)
        }
    }
}
```

> **Note**
>
> **Compatibility**: Requires **Compose Multiplatform 1.12.1+** and **Kotlin 2.4.0+**. Add `@file:OptIn(ExperimentalFoundationStyleApi::class)` to files referencing component styles.

### 2. Usage Example

```kotlin
@Composable
fun App() {
    ShadcnTheme {
        ShadcnButton(onClick = { /* ... */ }) {
            ShadcnText("Click Me")
        }
    }
}
```
