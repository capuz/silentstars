---
repo: "issue9/web"
name: "web"
description: "A general-purpose web framework"
originalDescription: "通用的 web 框架"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/issue9/web"
homepage: "https://pkg.go.dev/github.com/issue9/web"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["web-framework", "go", "golang", "framework-go", "framework", "web", "server", "api", "api-framework", "api-server"]
stars: 6
forks: 1
openIssues: 3
closedIssues: 6
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2015-06-28T14:25:28Z"
lastCommitAt: "2026-12-26T11:59:41Z"
lastReleaseAt: "2023-08-03T04:38:40Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 92
undervaluedScore: 77
maintainers: ["caixw"]
openGraphImageUrl: "https://opengraph.githubassets.com/c3f03c7cef299dc5574df41d7de2cd6fc584b6c5de4854480f5bc3f57222f92f/issue9/web"
discussionCount: 0
---

web is a fairly complete API development framework. Compared with simple routing, it provides more convenience features.
If you only need a simple routing tool, you can move on to [mux](https://github.com/issue9/mux).

## Installation

The project requires Go 1.27 or higher, and can be added as a dependency via Go Modules:

```bash
go get github.com/issue9/web
```

```go
package main

import (
	"errors"
	"log"
	"net/http"

	"github.com/issue9/web"
	"github.com/issue9/web/server"
)

func main() {
	srv, err := server.NewHTTP("web", "1.0.0", &server.Options{
		Startup: web.NewHTTPServerStartup(&http.Server{Addr: ":8080"}),
	})
	if err != nil {
		log.Fatal(err)
	}

	router := srv.Routers().New("default", nil)
	router.Get("/admins", getAdmins).
		Get("/groups", getGroups)

	if err := srv.Serve(); err != nil && !errors.Is(err, http.ErrServerClosed) {
		log.Fatal(err)
	}
}

func getAdmins(ctx *web.Context) web.Responser {
	return ctx.NotImplemented()
}

func getGroups(ctx *web.Context) web.Responser {
	return ctx.NotImplemented()
}
```

## Content Negotiation

Content negotiation features are managed by `Negotiation`, and are broadly divided into the following types:
