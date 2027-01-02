---
repo: "1995parham/koi"
name: "koi"
description: "Typed worker pools for Go — named workers, per-worker concurrency, graceful shutdown, and generic result mapping (Go 1.27)"
readmeQualityOk: true
url: "https://github.com/1995parham/koi"
homepage: "https://pkg.go.dev/github.com/1995parham/koi"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["concurrency", "generic-methods", "generics", "go", "go-generics", "go-library", "golang", "goroutine-pool", "goroutines", "job-queue"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2022-10-15T07:19:08Z"
lastCommitAt: "2027-01-02T10:40:17Z"
lastReleaseAt: "2026-08-20T01:59:43Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 75
undervaluedScore: 47
maintainers: ["1995parham"]
openGraphImageUrl: "https://opengraph.githubassets.com/f7c87f391639e63ff39860400f6821c73aaaa7743d6e59a95f7077f9989a819a/1995parham/koi"
---

# koi

Koi turns a function into a pool of workers. You put a worker into a pond, give it work, and read the results with their real type. Koi looks after the channels and the goroutines.

```go
pond := koi.NewPond[int, int]()
pond.MustRegisterWorker("square", koi.MustNewWorker(func(i int) int { return i * i }, 10, 4))

pond.AddWork("square", 7)
fmt.Println(<-pond.ResultChan("square")) // 49

pond.Close()
```

- 🧬 **Real types from start to end.** No `any`, and no type assertions on the results.
- 🏷️ **Workers have names.** Keep several in one pond, and send work to each by its name.
- 🎚️ **Each worker has its own size**: how many goroutines it runs, and how long its queue is.
- 🛬 **A clean stop.** `Close` finishes the work that was accepted. Work that comes later gets `ErrPondClosed`, not a panic.
- 🔥 **No result? No problem.** A worker of type `koi.NoReturn` has nothing that you must read.
- 🔁 **Change results on the way out** with `MapResults`, a generic method from Go 1.27.

## Install

```bash
go get github.com/1995parham/koi
```
