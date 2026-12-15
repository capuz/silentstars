---
repo: "lainio/err2"
name: "err2"
description: "Automatic and modern error handling package for Go"
readmeQualityOk: true
url: "https://github.com/lainio/err2"
language: "Go"
languages: ["Go"]
languagePcts: [90]
topics: ["assertion-library", "error", "error-handling", "errors", "go", "golang", "stacktrace", "try-catch", "unit-testing"]
stars: 81
forks: 7
openIssues: 0
closedIssues: 6
watchers: 4
contributors: 2
recentReleases: 0
createdAt: "2019-08-01T10:30:18Z"
lastCommitAt: "2026-12-15T09:55:44Z"
lastReleaseAt: "2025-04-02T16:28:50Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 94
undervaluedScore: 42
maintainers: ["lainio"]
openGraphImageUrl: "https://opengraph.githubassets.com/675e78c3bb25dcb7a9384476af552eb0e8cbccea5d5b3097c05e2c56528c2d9d/lainio/err2"
discussionCount: 7
---

# err2

----

The package extends Go's error handling with **fully automatic error checking
and propagation** like other modern programming languages: **Zig**, Rust, Swift,
etc. `err2` isn't an exception handling library, but an entirely orthogonal
package with Go's existing error handling mechanism.

```go
func CopyFile(src, dst string) (err error) {
	defer err2.Handle(&err)

	r := try.To1(os.Open(src))
	defer r.Close()

	w := try.To1(os.Create(dst))
	defer err2.Handle(&err, err2.Err(func(error) {
		try.Out(os.Remove(dst)).Logf("cleaning error")
	}))
	defer w.Close()

	try.To1(io.Copy(w, r))
	return nil
}
```

----

`go get github.com/lainio/err2`
