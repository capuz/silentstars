---
repo: "Stivo182/oscript-httpbin"
name: "oscript-httpbin"
description: "A service for testing and debugging HTTP requests"
originalDescription: "Cервис для тестирования и отладки HTTP-запросов"
descriptionLang: "ru"
readmeQualityOk: true
url: "https://github.com/Stivo182/oscript-httpbin"
language: "1C Enterprise"
languages: ["1C Enterprise"]
languagePcts: [99]
topics: ["api", "http", "http-server", "httpbin", "oscript", "testing", "hacktoberfest"]
stars: 19
forks: 2
openIssues: 0
closedIssues: 5
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2025-01-22T12:14:04Z"
lastCommitAt: "2026-12-25T10:58:29Z"
lastReleaseAt: "2026-01-09T21:55:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 95
undervaluedScore: 66
maintainers: ["Stivo182", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/2cbb3892b7c09b67935bddf9a0942dfe201c40762b0fd22b2d985acdd50f80da/Stivo182/oscript-httpbin"
---

# httpbin

`httpbin` - a local HTTP service on [OneScript](https://github.com/EvilBeaver/OneScript) for debugging integrations and testing HTTP clients. With it, you can see what data an application sends and reproduce a needed server response, for example 503, a delay, or a redirect. For scenarios that need their own response format, you can connect a custom route.

The service uses the [WINOW](https://github.com/autumn-library/winow) framework and implements an API modeled on [httpbin.org](https://httpbin.org/).

* 1\. [Installation](#installation)
* 2\. [Usage](#usage)
    * 2.1\. [CLI](#cli)
    * 2.2\. [Testing via OneUnit](#testing-oneunit)
    * 2.3\. [Testing via 1testrunner](#testing-1testrunner)
    * 2.4\. [Swagger UI](#swagger-ui)
* 3\. [Programming interface](#api)
* 4\. [Custom endpoints](#custom-endpoints)
* 5\. [Settings](#settings)

## Installation <a name="installation"></a>

``` bash
opm install httpbin
```

Requires OneScript 2.2.1 or later.

## Usage <a name="usage"></a>

### CLI <a name="cli"></a>

Start the service with the command:

``` bash
httpbin run
```
