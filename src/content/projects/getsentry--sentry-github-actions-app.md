---
repo: "getsentry/sentry-github-actions-app"
name: "sentry-github-actions-app"
description: "This app allows your organization to instrument Github Actions with Sentry. You can use this to get insight of what parts of your CI are slow or failing often"
readmeQualityOk: true
url: "https://github.com/getsentry/sentry-github-actions-app"
language: "Python"
languages: ["Python"]
languagePcts: [96]
topics: ["github", "instrumentation", "sentry", "tag-non-production"]
stars: 29
forks: 10
openIssues: 13
closedIssues: 6
watchers: 3
contributors: 122
recentReleases: 0
createdAt: "2022-03-25T19:15:17Z"
lastCommitAt: "2026-11-30T15:19:11Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 84
undervaluedScore: 54
maintainers: ["sentry-junior[bot]", "dependabot[bot]", "billyvg"]
openGraphImageUrl: "https://opengraph.githubassets.com/d1354938dd4413c1085536a855a4959c338618bc8c7b867c3d2a3230ed92493c/getsentry/sentry-github-actions-app"
fundingLinks: ["CUSTOM:https://sentry.io/pricing/", "CUSTOM:https://sentry.io/"]
---

# Sentry GitHub Actions App

**NOTE**: If this is a project you would like us to invest in, please let us know in [this issue](https://github.com/getsentry/sentry-github-actions-app/issues/46). You can try this app by following the steps in the "Try it out" section below.

[This app](https://github.com/apps/sentry-github-app-alpha) allows your organization to instrument GitHub Actions with Sentry. You can use this to get insights of what parts of your CI are slow or failing often.

It works by listening to GitHub workflow events via a webhook configured in a GitHub App. These events are then stored in Sentry as performance transactions. The best value for this project is when you have [Sentry's Discover](https://docs.sentry.io/product/discover-queries/) and [Dashboards](https://docs.sentry.io/product/dashboards/) in order to slice the data and answer the questions you care about. In a sense, this project turns GitHub's CI into an app which Sentry monitors, thus, you can use many of the features you're already familiar with.

**NOTE**: The Discover feature is only available on either a Business or Trial Plan.
