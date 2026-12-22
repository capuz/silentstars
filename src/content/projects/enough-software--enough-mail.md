---
repo: "Enough-Software/enough_mail"
name: "enough_mail"
description: "IMAP, POP3 and SMTP clients for Dart developers. Contains both low level as well as a high level API."
readmeQualityOk: true
url: "https://github.com/Enough-Software/enough_mail"
language: "Dart"
languages: ["Dart"]
languagePcts: [100]
topics: ["imap", "smtp", "email", "mail", "mime", "mime-parser", "smtp-client", "encodings", "dart", "dartlang"]
stars: 130
forks: 80
openIssues: 49
closedIssues: 184
watchers: 7
contributors: 26
recentReleases: 0
createdAt: "2020-01-25T14:48:16Z"
lastCommitAt: "2026-12-22T12:27:57Z"
lastReleaseAt: "2020-07-04T15:56:46Z"
status: "thriving"
tags: ["needs_contributors", "legacy_hero", "fork_magnet"]
healthScore: 92
undervaluedScore: 48
maintainers: ["robert-virkus", "djhobley", "nogringo"]
openGraphImageUrl: "https://opengraph.githubassets.com/6389e7736e0bf601efbdae6ee836ba93583d820ab94fd1ab50bdde959a357b73/Enough-Software/enough_mail"
---

# enough_mail

IMAP, POP3 and SMTP clients for Dart and Flutter email developers.

Available under the commercial friendly 
[MPL Mozilla Public License 2.0](https://www.mozilla.org/en-US/MPL/).

## Installation
Add this dependency your pubspec.yaml file:

```yaml
dependencies:
  enough_mail: ^3.0.1
```

Or for bleeding edge, use git directly:
```yaml
dependencies:
  enough_mail: 
    git:
      url: https://github.com/Enough-Software/enough_mail.git

```

## API Documentation
Check out the full API documentation at https://pub.dev/documentation/enough_mail/latest/

## High Level API Usage

The high level API abstracts away from IMAP and POP3 details, reconnects automatically and allows to easily watch a mailbox for new messages.
A simple usage example for using the high level API:
