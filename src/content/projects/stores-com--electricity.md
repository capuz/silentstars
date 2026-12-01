---
repo: "stores-com/electricity"
name: "electricity"
description: "An alternative to the built-in Express middleware for serving static files. Electricity follows a number of best practices for making web pages fast."
readmeQualityOk: true
url: "https://github.com/stores-com/electricity"
homepage: "https://www.npmjs.org/package/electricity"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [97]
stars: 28
forks: 4
openIssues: 0
closedIssues: 45
watchers: 18
contributors: 10
recentReleases: 4
createdAt: "2014-03-05T16:49:57Z"
lastCommitAt: "2026-12-01T21:48:26Z"
lastReleaseAt: "2026-12-01T21:49:32Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 95
undervaluedScore: 65
maintainers: ["freshlogic", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/601a1d1bae7eb4f76923b62c44e4a0a497366867261115f521982e3abfc86c76/stores-com/electricity"
---

# Electricity

An alternative to the built-in Express middleware for serving static files.
Electricity follows a number of best practices for making web pages fast.

The built-in Express middleware for serving static files is great if you need basic support for serving static files.
But if you want to follow [Best Practices for Speeding Up Your Web Site](http://developer.yahoo.com/performance/rules.html) you need something that can concat, gzip, and minify your static files. Electricity does all this and more without the need to create a complicated build process using Grunt or a similar build tool.

## Basic Usage

Typically, in an Express app you'd serve static files using the built-in middleware. Like this:

```javascript
const express = require('express');

app.use(express.static('public'));
```

To begin using Electricity simply replace the default static middleware:

```javascript
const express = require('express');
const electricity = require('electricity');

app.use(electricity.static('public'));
```
