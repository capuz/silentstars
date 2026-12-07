---
repo: "pkhamre/pi-container"
name: "pi-container"
description: "A security-hardened container environment for running the pi coding agent CLI in complete isolation."
readmeQualityOk: true
url: "https://github.com/pkhamre/pi-container"
language: "Shell"
languages: ["Shell", "Python"]
languagePcts: [46, 37]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-09-20T19:54:24Z"
lastCommitAt: "2026-12-07T12:10:30Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 77
undervaluedScore: 37
maintainers: ["pkhamre"]
openGraphImageUrl: "https://opengraph.githubassets.com/5eb370d0b96295084bcd1afa4cfd558e6932c59884a78b889e1b86db05195d9b/pkhamre/pi-container"
---

# Pi Container

Run Pi’s coding-agent CLI in a locked-down Docker or Podman container. The
current host directory is the only project directory mounted read-write.

## Prerequisites

- Docker or Podman
- GNU Make for build targets
- `curl` and Python 3 for `make build-latest`

## Build and run

```sh
make build
bin/pi-container
# Inside Pi, run /login to authenticate.
```

The default image is `pi-container:latest`. Add `bin/` to `PATH` to invoke
`pi-container` from any directory.

```sh
export PATH="$PWD/bin:$PATH"
pi-container --version
pi-container --print "list the files in this project"
PI_WORKSPACE=/path/to/project pi-container
```

All arguments other than the launcher options are passed directly to `pi`.
Pi’s own options include `--print`, `--mode json`, `--provider`, `--model`,
`--continue`, `--resume`, and `--offline`.
