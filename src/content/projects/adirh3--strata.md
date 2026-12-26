---
repo: "adirh3/Strata"
name: "Strata"
description: "A modern, token-driven Avalonia UI theme for professional desktop applications. Light, Dark, and High Contrast variants with 30+ custom controls."
readmeQualityOk: true
url: "https://github.com/adirh3/Strata"
language: "C#"
languages: ["C#"]
languagePcts: [100]
stars: 7
forks: 9
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-02-20T16:22:59Z"
lastCommitAt: "2026-12-26T20:36:01Z"
status: "thriving"
tags: ["solo_builder", "fork_magnet"]
healthScore: 85
undervaluedScore: 76
maintainers: ["adirh3", "yanivlavi", "liadtal"]
openGraphImageUrl: "https://opengraph.githubassets.com/ff7d75ca485b5e5c8582bf1ed9c0ba1c3fa187f5fb5addbc1fb583376666aa9b/adirh3/Strata"
---

# Strata UI Theme for Avalonia

A modern, token-driven Avalonia theme designed for professional desktop applications.  
Strata UI prioritizes readability, consistency, and accessible contrast across Light, Dark, and High Contrast variants.

---

## Quick Start

### 1. Add the project reference

```xml
<ProjectReference Include="path/to/StrataTheme/StrataTheme.csproj" />
```

Or, if published as a NuGet package:

```xml
<PackageReference Include="StrataUI.Theme" Version="0.3.87" />
```

### 2. Apply the theme in `App.axaml`

```xml
<Application xmlns="https://github.com/avaloniaui"
             xmlns:x="http://schemas.microsoft.com/winfx/2006/xaml"
             x:Class="YourApp.App"
             RequestedThemeVariant="Light">
  <Application.Styles>
    <SimpleTheme />
    <StyleInclude Source="avares://StrataTheme/StrataTheme.axaml" />
  </Application.Styles>
</Application>
```

> **Note:** `SimpleTheme` provides base templates for controls that Strata does not fully re-template. Strata's styles layer on top and override all visual properties.
