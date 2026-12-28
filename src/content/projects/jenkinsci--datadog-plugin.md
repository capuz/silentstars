---
repo: "jenkinsci/datadog-plugin"
name: "datadog-plugin"
description: "A Jenkins plugin used to forward metrics, events, and service checks to an account at Datadog, automatically."
readmeQualityOk: true
url: "https://github.com/jenkinsci/datadog-plugin"
homepage: "https://plugins.jenkins.io/datadog/"
language: "Java"
languages: ["Java"]
languagePcts: [98]
stars: 37
forks: 59
openIssues: 6
closedIssues: 71
watchers: 95
contributors: 790
recentReleases: 0
createdAt: "2015-08-26T23:41:56Z"
lastCommitAt: "2026-12-28T13:54:05Z"
status: "watched"
tags: ["hidden_gem", "legacy_hero", "community_watch", "funded", "fork_magnet"]
healthScore: 91
undervaluedScore: 51
maintainers: ["afontan", "rodrigo-roca", "newstars"]
openGraphImageUrl: "https://opengraph.githubassets.com/aa73f8e974cf29a267fe24f17f2010034a9c7a77e6297a78d1420a8b528bd585/jenkinsci/datadog-plugin"
fundingLinks: ["CUSTOM:https://crowdfunding.linuxfoundation.org/initiatives/jenkins", "CUSTOM:https://www.jenkins.io/donate/#why-donate"]
---

# Jenkins Datadog Plugin

A Jenkins plugin for automatically forwarding metrics, events, and service checks to a Datadog account.

**Note**: The [Jenkins CI plugin page][1] for this plugin references this documentation.

## Setup

### Installation

_This plugin requires [Jenkins 2.541.3][2] and Java 17._

_For older versions of Jenkins (i.e 1.632+), you can find the 1.2.0 version of the plugin [here](https://updates.jenkins.io/download/plugins/datadog/)._

This plugin can be installed from the [Update Center][3] (found at `Manage Jenkins -> Manage Plugins`) in your Jenkins installation:

1. Select the `Available` tab, search for `Datadog`, and select the checkbox next to `Datadog Plugin`.
2. Install the plugin by using one of the two install buttons at the bottom of the screen.
3. To verify the plugin is installed, search for `Datadog Plugin` on the `Installed` tab.

  Continue below for configuration.

**Note**: If you see an unexpected version of the `Datadog Plugin`, run `Check Now` from the `Manage Jenkins -> Manage Plugins` screen.

### Configuration

There are two ways to configure your plugin to submit data to Datadog:
