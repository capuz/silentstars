---
repo: "go-gorf/gorf"
name: "gorf"
description: "A Django inspired REST framework for Go, built on Gin"
readmeQualityOk: true
url: "https://github.com/go-gorf/gorf"
homepage: "https://go-gorf.github.io/gorf/"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["framework", "go", "golang", "rest-api", "gorf", "gin"]
stars: 27
forks: 0
openIssues: 0
closedIssues: 4
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2023-04-02T19:09:25Z"
lastCommitAt: "2026-12-24T10:51:04Z"
lastReleaseAt: "2023-05-28T18:45:49Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 97
undervaluedScore: 45
maintainers: ["tomvictor"]
openGraphImageUrl: "https://opengraph.githubassets.com/0bdf0650d5aa98938bb2b496c18cfdaa312966c13fded39d5b00a14f69ee5112/go-gorf/gorf"
discussionCount: 0
---

A Django inspired REST framework for Go, built on [Gin](https://github.com/gin-gonic/gin).

Describe a model once, and gorf serves it as a REST resource: list, create,
retrieve, update and delete, with validation, permissions, pagination,
filtering, search, ordering and an OpenAPI document. A project is made of
apps, as in Django, and an app written for one project can be registered in
another: the admin in this repository is one.

```go
type Todo struct {
	gormi.Model
	Title string `json:"title" binding:"required,max=200"`
	Done  bool   `json:"done"`
}

func routes(r *gorf.Router) {
	todos := &gorf.ViewSet[Todo]{
		Repo:         gormi.MustRepository[Todo](https://github.com/go-gorf/gorf/blob/HEAD/db),
		Permissions:  []gorf.Permission{gorf.IsAuthenticatedOrReadOnly},
		FilterFields: []string{"done"},
		SearchFields: []string{"title"},
		OrderFields:  []string{"title", "created_at"},
	}
	todos.Register(r.Group("/api"), "/todos")
}
```

That is `GET /api/todos?done=false&search=milk&ordering=-created_at&page=2`,
`POST /api/todos`, and `GET`, `PUT`, `PATCH` and `DELETE` on
`/api/todos/:id`, described at `/openapi.json` and browsable at `/docs`.
