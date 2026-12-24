---
repo: "mpyw/laravel-go-lint"
name: "laravel-go-lint"
description: "Go analyzers for Laravel Go (go.laravel.com) that find, before the program runs, the mistakes it would panic on at run time"
readmeQualityOk: true
url: "https://github.com/mpyw/laravel-go-lint"
homepage: "http://mpyw.me/laravel-go-lint/"
language: "Go"
languages: ["Go", "Shell"]
languagePcts: [73, 25]
topics: ["go", "golang", "laravel", "linter", "static-analysis"]
stars: 5
forks: 0
openIssues: 16
closedIssues: 8
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-12-09T12:15:03Z"
lastCommitAt: "2026-12-24T10:50:07Z"
lastReleaseAt: "2026-12-23T23:41:20Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 85
undervaluedScore: 57
maintainers: ["mpyw", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1489847618/dd8b6da2-48ed-415c-a35e-a56ca0ac1a32"
---

Go analyzers for [Laravel Go](https://go.laravel.com). They find mistakes before the program runs. The framework would panic on them, return an error, or silently ignore them. [What it checks](#what-it-checks) lists the areas of the framework, with a page for each.

## Overview

> **Important**
>
> The analyzers mirror `go.laravel.com` `v0.5.0`: its rules, and its panic messages word for word. Another version may check other things, or say them in other words. [Versions](#versions) says which release to use.

For example, `model` takes relationship and column names as strings, and reads `model` and `db` struct tags with reflection. A wrong name compiles. The framework panics the first time the code runs.

```go
package app

import "go.laravel.com/model"

type Post struct {
	ID       int64
	UserID   int64
	Title    string
	User     *User     `model:"belongs_to"`
	Comments []Comment `model:"has_many"`
}

type Comment struct {
	ID     int64
	PostID int64
	Body   string
	User   *User `model:"belongs_to"`
}

type User struct {
	ID   int64
	Name string
}

func Feed() *model.Builder[Post] {
	return model.Query[Post]().
		With("coments.user").
		Where("titel", "=", "Hello")
}
```
