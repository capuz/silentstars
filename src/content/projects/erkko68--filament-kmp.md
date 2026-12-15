---
repo: "Erkko68/filament-kmp"
name: "filament-kmp"
description: "Kotlin Multiplatform 3D graphics wrapper for Google's Filament engine, featuring first-class Compose Multiplatform integration across Android, iOS, Desktop, and Web."
readmeQualityOk: true
url: "https://github.com/Erkko68/filament-kmp"
homepage: "https://erkko68.github.io/filament-kmp/"
language: "Kotlin"
languages: ["Kotlin", "C++"]
languagePcts: [63, 24]
topics: ["android", "compose-multiplatform", "filament", "ios", "jvm", "kotlin", "kotlin-multiplatform", "web", "graphics-engine", "kotlin-library"]
stars: 65
forks: 4
openIssues: 0
closedIssues: 7
watchers: 0
contributors: 4
recentReleases: 8
createdAt: "2026-04-10T12:56:55Z"
lastCommitAt: "2026-12-15T17:02:27Z"
lastReleaseAt: "2026-11-12T16:25:40Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 99
undervaluedScore: 48
maintainers: ["Erkko68", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1206978771/1eb2a844-a1ba-4953-adfa-9cb310c24425"
discussionCount: 10
---

# Filament KMP

**Filament KMP** brings Google's [Filament](https://github.com/google/filament) physically based renderer to **Android**, **iOS**, **Desktop** and **Web** from one Kotlin API, with an optional **Compose Multiplatform** layer on top.

**▶ [Try the live web demo](https://erkko68.github.io/filament-kmp/)** — every sample scene, in your browser.

```kotlin
FilamentSceneView(
    modifier       = Modifier.fillMaxSize(),
    cameraState    = rememberCameraState(initialEye = Position(0f, 1f, 4f)),
    postProcessing = PostProcessing(bloom = Bloom(strength = 0.2f)),
) {
    Skybox(color = LinearColor(0.1f, 0.12f, 0.15f))
    IndirectLight(irradiance = SphericalHarmonics.NeutralStudio)   // soft ambient, no file to load
    DirectionalLight(direction = Direction(0.3f, -1f, -0.5f), intensity = LightIntensity.LuminousPower(100_000f))
    GltfInstance(asset = rememberGltfAsset { Res.readBytes("files/Duck.glb") })
}
```
