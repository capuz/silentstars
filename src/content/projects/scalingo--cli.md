---
repo: "Scalingo/cli"
name: "cli"
description: "Command Line client for Scalingo PaaS"
readmeQualityOk: true
url: "https://github.com/Scalingo/cli"
homepage: "https://cli.scalingo.com"
language: "Go"
languages: ["Go"]
languagePcts: [99]
stars: 131
forks: 28
openIssues: 17
closedIssues: 453
watchers: 7
contributors: 45
recentReleases: 0
createdAt: "2013-08-05T15:19:39Z"
lastCommitAt: "2026-12-18T09:53:09Z"
lastReleaseAt: "2015-10-23T22:46:14Z"
status: "thriving"
tags: ["needs_contributors", "legacy_hero"]
healthScore: 98
undervaluedScore: 48
maintainers: ["annabelle-scalingo", "EtienneM", "aurelien-reeves-scalingo"]
openGraphImageUrl: "https://opengraph.githubassets.com/8e6db8d10bff2ecfd08fc3d91821d1ffdd50145235d1b29dcce03f67c0c9ab33/Scalingo/cli"
---

# Scalingo-CLI v1.54.0

This repository contains the command line utility for the public PaaS Scalingo.

Visit our [website](https://scalingo.com).

## How to Build?

The project is using Go, then you need a running Go environment: [Official
documentation](https://golang.org/doc/install)

Once that's done, all you have to do is to `go get` the project, with the
following command:

```
go get github.com/Scalingo/cli/scalingo
```

That's it, you've build the latest version of the Scalingo CLI (the binary will
be present in `$GOPATH/bin/scalingo`)

## How to Upgrade?

```
go get -u github.com/Scalingo/cli/scalingo
```

## Run Behind a Proxy

You have to setup the following environment variables:

```
HTTP_PROXY=http://<proxy host>:<proxy port>
HTTPS_PROXY=https://<proxy host>:<proxy port>
```

## Disable Update Checking

By default the CLI is making an HTTP request to learn if a newer version is
available. To disable this feature, define the environment variable:

```
DISABLE_UPDATE_CHECKER=true
```
