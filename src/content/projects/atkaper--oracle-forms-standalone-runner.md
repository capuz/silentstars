---
repo: "atkaper/oracle-forms-standalone-runner"
name: "oracle-forms-standalone-runner"
description: "Oracle Forms Standalone Runner; run oracle forms 11 wep-applets standalone without browser (for example on Linux)"
readmeQualityOk: true
url: "https://github.com/atkaper/oracle-forms-standalone-runner"
language: "Java"
languages: ["Java"]
languagePcts: [100]
stars: 14
forks: 5
openIssues: 2
closedIssues: 0
watchers: 4
contributors: 2
recentReleases: 0
createdAt: "2022-09-24T15:28:04Z"
lastCommitAt: "2026-12-23T10:43:03Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 70
undervaluedScore: 26
maintainers: ["atkaper"]
openGraphImageUrl: "https://opengraph.githubassets.com/4ecf92e0cde07bf441dc1854f56fcdca9072cda9ed6cb4083a08ab063073b500/atkaper/oracle-forms-standalone-runner"
---

# Oracle Forms Standalone Runner

You can use this code to run both Oracle 11 and Oracle 12 forms applications.
It has been tested this on the following versions: 11.1.2.1, 11.1.2.2, 12.2.1.3, and 12.2.1.4.

---

Warning: requirement - you need a __JAVA 8 JDK (or runtime)__ to (build and) start this thing!

---

See also the blog page about how I created this code: https://www.kaper.com/java/oracle-forms-standalone-runner/

At the office, we still use some old oracle-forms-11 applications. The "normal" users will run these from windows,
in the Edge browser switched to old Internet-Explorer compatibility mode...
You can not start Oracle Forms Applets in any other browser or operating system, as applets are no longer supported.

__As I do run a Linux machine, I do not have Edge, and needed something else to run the Oracle-Forms applications__.

__This standalone application will:__
- start a proxy to run between applet and server to handle cookies,
- read the html page from the URL as passed in on the command line,
- find the last applet tag in there,
- and will try to start it.
