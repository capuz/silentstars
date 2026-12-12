---
repo: "Moult/threadbare"
name: "threadbare"
description: "Frugal PHP + SQLite forum"
readmeQualityOk: true
url: "https://github.com/Moult/threadbare"
language: "PHP"
languages: ["PHP", "Shell"]
languagePcts: [58, 27]
stars: 5
forks: 1
openIssues: 3
closedIssues: 12
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2025-04-25T13:53:48Z"
lastCommitAt: "2026-12-12T21:31:52Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 87
undervaluedScore: 77
maintainers: ["brunopostle", "Moult"]
openGraphImageUrl: "https://opengraph.githubassets.com/e22ac59be3e2f52f001bc01b2dd8881e8a5aef0222e32b78a6de5d25ebaf7efb/Moult/threadbare"
---

# Threadbare

Threadbare is a [frugal](https://idlewords.com/talks/website_obesity.htm) PHP + SQLite based forum.

Threadbare is:

 - Free software (AGPL-3.0-or-later)
 - 400KB. For context, PHPBB is 35MB, Flarum is 65MB, Discourse is ... you don't want to know (hint: 130MB excluding dependencies)
 - A single PHP (i.e. easy to host) file about a thousand lines long with zero boilerplate or design patterns.
 - Uses SQLite. Unless you have a thousand new posts a day, you're not going to notice.
 - 100% works without [JavaScript](https://tonsky.me/blog/js-bloat/). Conservatively optionally enhanced with up to 70KB (before gzip) on the heaviest page.
 - Very semantic HTML. Best viewed in [elinks](https://thinkmoult.com/using-elinks-browse-web.html).
 - Heaviest page load in 25 milliseconds. 2ms if cached. Basically like a static website.
 - Opinionated. There are no settings.
 - Relies on SendGrid for email and hCaptcha / Akismet for bots.
 - Secure. I think. I hope. Let me know if it isn't.

Threadbare is not:
