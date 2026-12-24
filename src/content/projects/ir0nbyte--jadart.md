---
repo: "IR0NBYTE/Jadart"
name: "Jadart"
description: "Jadart is a fast Flutter decompiler designed for Agents/Mobile Security Researchers."
readmeQualityOk: true
url: "https://github.com/IR0NBYTE/Jadart"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["dart", "decompiler", "flutter", "mobile-security", "reverse-engineering", "android", "android-security", "apk-analysis", "binary-analysis", "bugbounty"]
stars: 59
forks: 15
openIssues: 0
closedIssues: 286
watchers: 0
contributors: 4
recentReleases: 4
createdAt: "2026-09-06T10:21:20Z"
lastCommitAt: "2026-12-24T10:45:40Z"
lastReleaseAt: "2026-12-15T06:46:17Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 44
maintainers: ["IR0NBYTE"]
openGraphImageUrl: "https://opengraph.githubassets.com/00d031d9329a707735f21010260a31785c15d98d84f30722a1bd8032bb75d1a4/IR0NBYTE/Jadart"
discussionCount: 0
---

[ci-badge]: https://github.com/IR0NBYTE/Jadart/actions/workflows/tests.yml/badge.svg
[ci]: https://github.com/IR0NBYTE/Jadart/actions/workflows/tests.yml

Jadart is a decompiler for Flutter apps. It reads the Dart AOT snapshot inside an APK, an
IPA or a bare `libapp.so` and prints the class tree, each function as pseudo-Dart, the
strings, the constants and the call graph. It is a command line tool written in Python,
and it runs offline.

## Example

This method is in the test app the repository ships
([constructs.dart](https://github.com/IR0NBYTE/Jadart/blob/HEAD/tests/fixtures/app/lib/constructs.dart)):

```dart
bool benchWithdraw(int amount) {
  if (amount > balance) return false;
  balance -= amount;
  return true;
}
```

Jadart reads it back from the compiled library:

```
$ jadart lift tests/fixtures/clean/lib/arm64-v8a/libapp.so benchWithdraw
// benchWithdraw(a1)  0x1eebac  (36 bytes)
  if (a1 > this.field_0x8) {
    return false;
  } else {
    this.field_0x8 -= a1;
    return true;
  }
```
