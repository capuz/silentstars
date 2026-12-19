---
repo: "fsvreddit/automod-neo"
name: "automod-neo"
description: "An enhanced replacement for AutoModerator"
readmeQualityOk: true
url: "https://github.com/fsvreddit/automod-neo"
homepage: "https://developers.reddit.com/apps/automod-neo"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["automoderator", "devvit", "reddit"]
stars: 6
forks: 2
openIssues: 7
closedIssues: 68
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-06-04T14:57:38Z"
lastCommitAt: "2026-12-19T09:30:25Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 94
undervaluedScore: 38
maintainers: ["fsvreddit", "CR29-22-2805"]
openGraphImageUrl: "https://opengraph.githubassets.com/4b54b0fb19769c24c7c90a62f8bf16a2be0cdd4b4a4331df03c60f0684a47e1e/fsvreddit/automod-neo"
---

This app replicates nearly all features of AutoModerator and adds some new features. Most existing AutoModerator rules are **fully compatible** with Automod Neo and can be copied from your existing AutoModerator config into this app's config.

[Full Documentation](https://github.com/fsvreddit/automod-neo/blob/main/documentation.md). Rules are configured in the app's settings for your subreddit.

[Migration Guide](https://github.com/fsvreddit/automod-neo/blob/main/migrating.md)

## Behaviour differences

All regular expressions use Javascript regex syntax. This can be different to Python regex (that used by AutoModerator) but most regular expressions that worked in OG Automod will work here too. Unlike OG AutoMod, full lookahead/lookbehind support is available. Some regexes that use Unicode code points or other Python-specific syntax may need to be reworked.

All regular expressions are evaluated with the Unicode flag on, allowing for constructs such as the [\p metacharacter](https://www.w3schools.com/Jsref/jsref_regexp_meta_p.asp) for more advanced searches without having to identify specific UNICODE code points.
