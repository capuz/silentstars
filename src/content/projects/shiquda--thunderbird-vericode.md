---
repo: "shiquda/thunderbird-vericode"
name: "thunderbird-vericode"
description: "Thunderbird add-on that detects verification codes (OTP / 2FA login codes) in new emails and copies them from a notification. Runs locally."
readmeQualityOk: true
url: "https://github.com/shiquda/thunderbird-vericode"
homepage: "https://addons.thunderbird.net/thunderbird/addon/thunderbird-vericode/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [88]
topics: ["thunderbird", "thunderbird-addon", "clipboard", "email", "otp", "thunderbird-extension", "verification-code"]
stars: 7
forks: 5
openIssues: 0
closedIssues: 8
watchers: 1
contributors: 3
recentReleases: 4
createdAt: "2025-05-28T11:44:53Z"
lastCommitAt: "2026-12-30T11:09:40Z"
lastReleaseAt: "2026-12-30T11:00:27Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 93
undervaluedScore: 86
maintainers: ["shiquda", "sw-man"]
openGraphImageUrl: "https://opengraph.githubassets.com/c9834373cfff04c4f913ddf4888262e27c9daf447b1151e0eeacae893ba0bd40/shiquda/thunderbird-vericode"
---

# Vericode for Thunderbird

Copy a sign-in code from a Thunderbird notification without opening the email. Vericode looks for one-time codes in new mail on your device. By default, it waits for your click and leaves the email in your inbox.

[Install from Thunderbird Add-ons](https://addons.thunderbird.net/thunderbird/addon/thunderbird-vericode/) · [Download the latest XPI](https://github.com/shiquda/thunderbird-vericode/releases/latest) · [What's new](https://github.com/shiquda/thunderbird-vericode/blob/HEAD/CHANGELOG.md)

Requires **Thunderbird 137 or later**. The store may offer an earlier version while an update is under review. To install the GitHub release, download the `.xpi` and choose **Add-ons and Themes → gear icon → Install Add-on From File…** in Thunderbird.

## Try it without waiting for an email

Open **Add-ons and Themes → Vericode → Options**. Under **Test your settings**, paste this example and click **Test**:

```text
Your verification code is 482913. Use this code to verify your login.
```

You should see `482913` and the matching rule. For a full email, paste the subject on the first line and the body below it.
