---
repo: "hajimehoshi/ekuma"
name: "ekuma"
description: "A JavaScript engine in pure Go"
readmeQualityOk: true
url: "https://github.com/hajimehoshi/ekuma"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["go", "golang", "javascript"]
stars: 176
forks: 5
openIssues: 3
closedIssues: 10
watchers: 1
contributors: 3
recentReleases: 2
createdAt: "2026-11-13T18:03:37Z"
lastCommitAt: "2026-12-01T12:01:05Z"
lastReleaseAt: "2026-11-27T15:38:03Z"
status: "newborn"
tags: ["solo_builder"]
healthScore: 85
undervaluedScore: 30
maintainers: ["hajimehoshi"]
openGraphImageUrl: "https://opengraph.githubassets.com/17137eaa24752d3d0515645f51a0ceabd37ef5628696f9a5923379bc55d66f2e/hajimehoshi/ekuma"
---

# Ekuma

Ekuma is a JavaScript engine written in pure Go. Its bytecode interpreter runs without a JIT. It
implements nearly all of ES2026. The Go API is unstable. See [Status](#status).

```go
package main

import (
	"context"
	"fmt"
	"log"

	"github.com/hajimehoshi/ekuma"
)

func main() {
	var vm ekuma.VM
	script, err := vm.ParseScript("hello.js", `"Hello, " + ["wor", "ld"].join("")`)
	if err != nil {
		log.Fatalf("parse: %v", err)
	}
	result, err := script.Evaluate(context.Background())
	if err != nil {
		log.Fatalf("evaluate: %v", err)
	}
	fmt.Println(result.String()) // Hello, world
}
```

The zero value of `ekuma.VM` is ready to use. A `VM` must not be copied after first use.

## Performance

Each value is the geometric mean of the benchmark times relative to Ekuma in one round of
the suite. Lower is faster.
