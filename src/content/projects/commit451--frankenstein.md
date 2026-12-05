---
repo: "Commit451/Frankenstein"
name: "Frankenstein"
description: "Relaunch Android app when it crashes"
readmeQualityOk: true
url: "https://github.com/Commit451/Frankenstein"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [100]
topics: ["android", "crash", "launch"]
stars: 10
forks: 3
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2017-01-23T17:45:41Z"
lastCommitAt: "2026-12-05T19:35:11Z"
lastReleaseAt: "2017-03-09T15:59:27Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 80
undervaluedScore: 28
maintainers: ["VeldtJumper"]
openGraphImageUrl: "https://opengraph.githubassets.com/9f6c365f619542fbd3b601790bf9e6c7a77eb01abaf9331bfe405661a0d188d0/Commit451/Frankenstein"
---

# Frankenstein

Relaunch your Android app when it crashes

## Dependency

Add `mavenCentral()` to your dependency repositories, then use the latest published version:

```kotlin
dependencies {
    implementation("com.commit451:frankenstein:1.2.1")
}
```

# Usage
```java
public class App extends Application {

    @Override
    public void onCreate() {
        super.onCreate();

        //if you have a DEFAULT activity defined
        Frankenstein.register(this);
    }
}
```
If you do not have a default activity defined:
```java
//specific the intent you want to relaunch when the app crashes
Frankenstein.register(this, new Intent(this, LaunchActivity.class));
```
Make sure to call this after setting up any crash reporting software such as Fabric. Now later, if your app crashes, your `LaunchActivity` will be launched

Android Studio clears LogCat when the app is restarted, so, you might want to surround the registration with a non-debug check:
```java
if (!BuildConfig.DEBUG) {
    Frankenstein.register(this);
}
```
