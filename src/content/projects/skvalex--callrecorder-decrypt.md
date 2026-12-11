---
repo: "skvalex/callrecorder-decrypt"
name: "callrecorder-decrypt"
description: "Simple command line tool to decrypt Call Recorder's .craf files"
readmeQualityOk: true
url: "https://github.com/skvalex/callrecorder-decrypt"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [100]
stars: 10
forks: 2
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 2
createdAt: "2020-02-03T01:14:06Z"
lastCommitAt: "2026-12-11T19:56:55Z"
lastReleaseAt: "2026-12-11T19:57:15Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 70
undervaluedScore: 32
maintainers: ["skvalex"]
openGraphImageUrl: "https://opengraph.githubassets.com/9eefda5f23655de961d9b77d96e4d4d91ed47be0f4241a996f1b47eeadde47b0/skvalex/callrecorder-decrypt"
---

# callrecorder-decrypt
This is a simple command line tool to decrypt Call Recorder's .craf files  

## Download
You can download precompiled jar [here](https://github.com/skvalex/callrecorder-decrypt/releases)

## How to run
Precompiled .jar:
`java -jar callrecorder-decrypt.jar -k [PATH_TO_KEY] password craf_file` 

From sources:
`./gradlew run --args="-k [PATH_TO_KEY] password craf_file"`

To build .jar:
`./gradlew assemble` (callrecorder-decrypt.jar is going to be in build/libs)

## Changelog
### version 1.0.3
- when a file cannot be decrypted, prints how it is laid out (numbers only, no phone numbers, names or notes) to send to the developer
- `--debug` prints the same for any file

### version 1.0.2
- decrypts files whose CRAF header is not right before the metadata (left by Call Recorder after editing a record)

### version 1.0.1
- supports files created by Call Recorder 3.3.7+
