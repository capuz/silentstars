---
repo: "crazy-max/echo-ipfilter"
name: "echo-ipfilter"
description: "Middleware that provides ipfilter support for echo framework"
readmeQualityOk: true
url: "https://github.com/crazy-max/echo-ipfilter"
language: "Go"
languages: ["Go", "Dockerfile"]
languagePcts: [73, 22]
topics: ["ipfilter", "echo", "echo-framework", "middleware", "golang"]
stars: 15
forks: 2
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2019-09-15T00:32:11Z"
lastCommitAt: "2026-12-13T18:14:33Z"
lastReleaseAt: "2022-07-16T20:43:25Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "funded"]
healthScore: 64
undervaluedScore: 51
maintainers: ["crazy-max", "renovate-bot", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/34b8c22cc0aa4dc8bc78e820c700cf531780760ba4756c1b05d9fc9a7136e973/crazy-max/echo-ipfilter"
fundingLinks: ["GITHUB:https://github.com/crazy-max", "CUSTOM:https://www.paypal.me/crazyws"]
discussionCount: 0
---

## About

IP filtering middleware for [Echo](https://echo.labstack.com), backed by
[jpillora/ipfilter](https://github.com/jpillora/ipfilter).

## Installation

```
go get github.com/crazy-max/echo-ipfilter/v2
```

## Usage

This example allows requests from `10.1.1.0/24` and `10.1.2.0/24`. Requests
from other addresses, including localhost, receive HTTP 403.

> **Important**
>
> By default, Echo uses the connection peer's IP. Behind a reverse proxy,
> configure Echo's `IPExtractor` for your trusted proxies so the middleware
> filters on the client's IP. See Echo's
> [IP address guide](https://echo.labstack.com/guide/ip-address/).

```go
package main

import (
	"log"
	"net/http"

	ipfilter "github.com/crazy-max/echo-ipfilter/v2"
	"github.com/labstack/echo/v5"
)

func main() {
	e := echo.New()

	e.Use(ipfilter.MiddlewareWithConfig(ipfilter.Config{
		WhiteList: []string{
			"10.1.1.0/24",
			"10.1.2.0/24",
		},
		BlockByDefault: true,
	}))

	e.GET("/", func(c *echo.Context) error {
		return c.String(http.StatusOK, "Hello, World!\n")
	})

	if err := e.Start(":1323"); err != nil {
		log.Fatal(err)
	}
}
```
