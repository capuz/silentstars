---
repo: "geoffwoollams/wine-uwp"
name: "wine-uwp"
description: "Run UWP (Microsoft Store) apps on Linux with a patched Wine 11"
readmeQualityOk: true
url: "https://github.com/geoffwoollams/wine-uwp"
language: "C"
languages: ["C", "Python"]
languagePcts: [51, 33]
topics: ["uwp", "uwp-games", "wine"]
stars: 10
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 9
createdAt: "2026-11-24T22:20:26Z"
lastCommitAt: "2026-11-30T14:06:42Z"
lastReleaseAt: "2026-11-29T03:49:03Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 80
undervaluedScore: 51
maintainers: ["geoffwoollams"]
openGraphImageUrl: "https://opengraph.githubassets.com/cd702afccfaed94fdd75bc570fdea22b94773baa38c164cbc696e2515ca2bdba/geoffwoollams/wine-uwp"
discussionCount: 0
---

# wine-uwp

Run **UWP (Microsoft Store) apps and games** on Linux with a patched Wine 11.23 (development release).

UWP apps don't create a normal Win32 window. They ask Windows for a `CoreApplication`, get a `CoreWindow`, and read their identity, storage, licence and sign-in from WinRT classes that Wine 11.23 mostly lacks. This project adds the missing pieces, without touching the app's files:

- a `CoreApplication`/`CoreWindow` host (window with the app's own icon, fullscreen, lifecycle, keyboard, and mouse input including pointer events, raw mouse motion for mouse look and a hideable cursor)
- package identity read from the app's `AppxManifest.xml`
- `ApplicationData` (local files and settings), `GameSaveProvider` (Xbox connected storage kept on disk), `DisplayRequest`
- an offline Xbox sign-in for your Linux user, and an offline Store licence for the app itself (`StoreContext` and the older `CurrentApp`); Xbox Live web requests fail cleanly as "no network", and a local Xbox Live device address lets games create their sessions
- `MessageDialog` (shown as a small window of its own) and other everyday WinRT classes games ask for
- a partial `Windows.UI.Xaml`, so simple XAML apps…
