---
repo: "z-opc-foundation/z-util"
name: "z-util"
description: "A multi-module utility library collection for everyday Java development (core/cache/ioc/aop/dsl/parser/expr/workflow/http/jdbc/math/ml/office/media/visualization/monitor/devops/distribute/cli/ch, etc.)"
originalDescription: "面向日常 Java 开发的多模块工具库集合(core/cache/ioc/aop/dsl/parser/expr/workflow/http/jdbc/math/ml/office/media/visualization/monitor/devops/distribute/cli/ch 等)"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/z-opc-foundation/z-util"
language: "Java"
languages: ["Java"]
languagePcts: [99]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2019-07-06T04:21:23Z"
lastCommitAt: "2026-12-29T13:41:54Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 84
undervaluedScore: 69
maintainers: ["yuku123"]
openGraphImageUrl: "https://opengraph.githubassets.com/386c2ccbe873091a157a4ec3acbe7479eb0f56df92fdcf68a0d06213def75c23/z-opc-foundation/z-util"
---

# z-util

> The underlying Java utility library for the one-person company foundation: 94 module POMs · Java 8/17 baseline · reference on demand, upgrade on demand.

`z-util` is the **foundation library** of z-opc-foundation. Other repos in the organization (the z-boot starter family, z-opc, z-ctc, z-mq, z-gw, etc.) rely on it for strings/collections/IO/encryption/JWT, JSON and multi-format parsing, expression and object-shaping DSLs, data sources and dynamic queries, caching, IoC/AOP/proxies, binary serialization, monitoring, Office, images, math and ML, all gathered here.

The specific problem it solves is **the same small thing being written N times across the whole organization**. After consolidation there is only one convention:
paging is only `core.meta.page.PageResult`, JWT is only `core.jwt.Jwt` (z-ctc's `JwtUtil` has been changed to a facade that delegates to it), distributed IDs are only `distributes.sequence.*`, and the chain "fetch from the database → in-memory SQL → object shaping" is only `z-util-jdbc` + `z-util-expr-sql` + `z-util-expr-obj`.

---

