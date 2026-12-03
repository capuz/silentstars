---
repo: "felipereyel/goth-stack"
name: "goth-stack"
description: "Go Server with SSR templates"
readmeQualityOk: true
url: "https://github.com/felipereyel/goth-stack"
language: "Go"
languages: ["Go", "templ"]
languagePcts: [64, 34]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2023-09-02T02:30:06Z"
lastCommitAt: "2026-12-03T02:55:16Z"
status: "thriving"
tags: []
healthScore: 70
undervaluedScore: 34
maintainers: ["felipereyel"]
openGraphImageUrl: "https://opengraph.githubassets.com/df17f4731b83acf94ec30c6237318c2a20e3999680e2bfe6b2048c3af9d38021/felipereyel/goth-stack"
---

# goth-stack

## Components
- Go + Fiber
- Tailwind
- HTMX
- SQLite
- Custom auth

## Tools

Go 1.25 and up required. `templ` (template generation) and `air` (optional, hot reload) are tracked as Go tool dependencies in `go.mod`, so no global install is needed:

```bash
go tool templ generate
go tool air serve
```

### Tailwind and Htmx
This project download the statics to embed in the bundle

## How to run
Before running be sure to add all required environment variables (see [env example](https://github.com/felipereyel/goth-stack/blob/HEAD/.env.example)) 

```bash
# Generate templates and download statics
make

# Run direct
go run main.go serve

# or run with air for hot reload
go tool air serve

# migrate up
go tool air migrate:up

# migrate down N (N is the number of migrations down)
go tool air migrate:down N
```

## Roadmap

### Done
- Go
- HTMx
- Tailwind
- Templ
- Custom auth
- JWT cookie auth
- Embeded Migrations

### Next
- [ ] Access + refresh tokens
- [ ] SQL Autogeneration with [sqlc](https://github.com/sqlc-dev/sqlc)
