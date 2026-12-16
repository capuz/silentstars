---
repo: "thomaslaich/smithy-dotnet"
name: "smithy-dotnet"
description: "Smithy code generation for .NET. Typed clients, ASP.NET Core servers, and models, generated during dotnet build."
readmeQualityOk: true
url: "https://github.com/thomaslaich/smithy-dotnet"
homepage: "https://thomaslaich.github.io/smithy-dotnet/"
language: "C#"
languages: ["C#", "Java"]
languagePcts: [56, 29]
topics: ["csharp", "dotnet", "smithy", "nsmithy", "api", "aspnetcore", "codegen", "idl"]
stars: 19
forks: 0
openIssues: 1
closedIssues: 28
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-04-19T16:37:54Z"
lastCommitAt: "2026-12-16T16:43:06Z"
lastReleaseAt: "2026-05-24T18:42:29Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 98
undervaluedScore: 53
maintainers: ["thomaslaich", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/d4a40972ea74b166501268ac1e495e1dcf69518b101c7fd993c49ecc40094e38/thomaslaich/smithy-dotnet"
---

# NSmithy

**[Docs](https://thomaslaich.github.io/smithy-dotnet/)** · **[Quick start](https://thomaslaich.github.io/smithy-dotnet/getting-started/quick-start/)** · **[Examples](https://github.com/thomaslaich/smithy-dotnet/blob/HEAD/examples/README.md)** · **[Design docs](https://github.com/thomaslaich/smithy-dotnet/blob/HEAD/designs/README.md)** · **[Changelog](https://github.com/thomaslaich/smithy-dotnet/blob/HEAD/CHANGELOG.md)**

NSmithy generates clients, ASP.NET Core servers, and model types in C# and F# from [Smithy](https://smithy.io) models as part of `dotnet build`. There is no separate codegen step, and a client and server generated from the same model agree on routes, serialization, and errors.

> **Preview:** expect some API changes before 1.0.

## Example

A model:

```smithy
@restJson1
service HelloService {
    version: "2006-03-01"
    operations: [SayHello]
}

@readonly
@http(method: "GET", uri: "/hello/{name}")
operation SayHello {
    input := {
        @required
        @httpLabel
        name: String
    }
    output := {
        @required
        message: String
    }
}
```

A server implements the generated handler interface and maps the generated routes:
