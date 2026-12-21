---
repo: "jenkinsci/envinject-plugin"
name: "envinject-plugin"
description: "This plugin makes it possible to setup a custom environment for your jobs"
readmeQualityOk: true
url: "https://github.com/jenkinsci/envinject-plugin"
homepage: "https://plugins.jenkins.io/envinject"
language: "Java"
languages: ["Java"]
languagePcts: [88]
topics: ["environment-variables", "environment", "jenkins", "jenkins-plugin"]
stars: 90
forks: 110
openIssues: 115
closedIssues: 253
watchers: 96
contributors: 749
recentReleases: 0
createdAt: "2011-07-16T20:09:41Z"
lastCommitAt: "2026-12-21T14:43:21Z"
lastReleaseAt: "2022-09-23T08:32:32Z"
status: "thriving"
tags: ["legacy_hero", "community_watch", "funded", "fork_magnet"]
healthScore: 93
undervaluedScore: 34
maintainers: ["cvas22", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/05efc54f5e2d9f76531e90847d58de222bb36c9951ee9f3e61df07db07d06c5c/jenkinsci/envinject-plugin"
fundingLinks: ["CUSTOM:https://crowdfunding.linuxfoundation.org/initiatives/jenkins", "CUSTOM:https://www.jenkins.io/donate/#why-donate"]
---

# Environment Injector (EnvInject) Plugin

Set up a custom environment for your Jenkins jobs.

Features:

- Removes inherited environment variables by the Jenkins Java process
- Injects environment variables at node (controller/agent) startup
- Executes a setup script before or/and after a SCM checkout for a run
- Injects environment variables before or/and after a SCM checkout for a run
- Injects environment variables as a build step for a run
- Securely injects password values for a run
- Exports environment variables at the end of the build in order to display the set of environment variables used for each build

## Installation and downloads

The plugin is used by about 45,000 Jenkins installations (see the installs badge above for the live count).

- Install it from **Manage Jenkins > Plugins** by searching for "Environment Injector".
- With the plugin installation manager: `jenkins-plugin-cli --plugins envinject`
- Download the latest `.hpi` directly: [envinject.hpi](https://updates.jenkins.io/latest/envinject.hpi)
- All released versions: [update center archive](https://updates.jenkins.io/download/plugins/envinject/)
