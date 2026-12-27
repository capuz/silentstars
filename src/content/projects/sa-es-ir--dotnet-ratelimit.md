---
repo: "sa-es-ir/DotNet.RateLimit"
name: "DotNet.RateLimit"
description: "A Distributed RateLimit for Controller-Actions and Minimal API."
readmeQualityOk: true
url: "https://github.com/sa-es-ir/DotNet.RateLimit"
language: "C#"
languages: ["C#"]
languagePcts: [100]
topics: ["aspnet-core", "dotnet", "rate-limiting", "ratelimiter", "throttling"]
stars: 147
forks: 17
openIssues: 0
closedIssues: 14
watchers: 6
contributors: 7
recentReleases: 0
createdAt: "2022-02-06T09:09:07Z"
lastCommitAt: "2026-12-27T15:38:49Z"
lastReleaseAt: "2025-12-20T18:28:46Z"
status: "thriving"
tags: []
healthScore: 93
undervaluedScore: 37
maintainers: ["sa-es-ir", "rookery-agent", "MarkCiliaVincenti"]
openGraphImageUrl: "https://opengraph.githubassets.com/d92d430ce8cc63d11d819036391566cbd87dba63f04f01ec3a46c51c0f3614ab/sa-es-ir/DotNet.RateLimit"
---

# DotNetRateLimiter

This is a RateLimit that works with ActionFilters and EndPointFilters! An approach designed to control the request rate
for a specific Action, Controller, or minimal endpoint. The idea behind this solution is to solve the middleware problem
because the [Middlewares](https://docs.microsoft.com/en-us/aspnet/core/fundamentals/middleware/?view=aspnetcore-6.0)
affects all requests, but with filters, you can limit some of the critical endpoints.

It also supports `HttpTrigger` functions in **Azure Functions** (isolated worker) through the separate `DotNetRateLimiter.AzureFunctions` package, see [Using with Azure Functions](https://github.com/sa-es-ir/DotNet.RateLimit#using-with-azure-functions-isolated-worker).

Rate Limit uses **In-Memory** cache by default, but if you set up a **Redis** connection, it will use Redis. It is
recommended to use Redis for checking the rate limit in distributed applications. By default, it limits the IP
address, but you can set an identifier (default name is ClientId) in the request headers, and the header name is configurable.

## How to add in DI

You can add RateLimit in Startup like this:
