---
repo: "hardkoded/e2e-dotnet"
name: "e2e-dotnet"
description: "Community .NET port of the e2e agentic testing framework."
readmeQualityOk: true
url: "https://github.com/hardkoded/e2e-dotnet"
homepage: "https://hardkoded.com/e2e-dotnet"
language: "C#"
languages: ["C#"]
languagePcts: [93]
stars: 18
forks: 3
openIssues: 53
closedIssues: 2124
watchers: 0
contributors: 5
recentReleases: 10
createdAt: "2026-10-02T21:56:39Z"
lastCommitAt: "2026-12-22T20:12:57Z"
lastReleaseAt: "2026-10-18T22:18:34Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 99
undervaluedScore: 57
maintainers: ["kblok"]
openGraphImageUrl: "https://opengraph.githubassets.com/923a07fd42ba5761640589fb63888db4e05102bf9f878dabcf319d981cc09f52/hardkoded/e2e-dotnet"
fundingLinks: ["GITHUB:https://github.com/hardkoded"]
---

# E2E for .NET

Community [.NET](https://dotnet.microsoft.com) port of [e2e](https://github.com/e2e-inc/e2e), the agentic end-to-end testing framework for web, mobile, and desktop apps. Describe a goal in natural language, let an agent drive the app, then check the result with locators.

```csharp
using E2E;
using E2E.NUnit;
using NUnit.Framework;

public sealed class BillingTests : E2ETest
{
    [Test]
    public async Task Member_upgrades_to_Pro()
    {
        await Screen.NavigateAsync("/settings/billing");
        await Agent.ActAsync("upgrade the workspace to the Pro plan");
        await Agent.AssertAsync("the invoice preview shows a prorated amount");
        await Expect.That(Screen.GetByRole("status")).ToContainTextAsync("Pro");
    }
}
```

You can use a ChatGPT, GitHub Copilot, OpenCode Console, or SuperGrok subscription without a separate API key. Local models and API keys work too.

When a coding agent sets up or migrates tests, it should keep your chosen or configured provider. If you haven't picked one, it should ask which login to use and wait for your answer before writing config or tests. Asking for locators only skips agent setup.
