---
repo: "jsakamoto/nupkg-selenium-webdriver-chromedriver"
name: "nupkg-selenium-webdriver-chromedriver"
description: "The NuGet package include Selenium Google Chrome Driver files for Win32, macOS, and Linux."
readmeQualityOk: true
url: "https://github.com/jsakamoto/nupkg-selenium-webdriver-chromedriver"
language: "C#"
languages: ["C#"]
languagePcts: [98]
stars: 140
forks: 26
openIssues: 4
closedIssues: 83
watchers: 14
contributors: 6
recentReleases: 0
createdAt: "2013-08-28T15:53:10Z"
lastCommitAt: "2026-12-17T23:00:07Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 97
undervaluedScore: 41
maintainers: ["jsakamoto"]
openGraphImageUrl: "https://opengraph.githubassets.com/6576ada27214a95d93130176a1e10cd4443ee961f6c31f4368262d211083b64f/jsakamoto/nupkg-selenium-webdriver-chromedriver"
---

# NuGet package - Selenium WebDriver ChromeDriver

## What's this?

This NuGet package installs Chrome Driver (Win32, macOS, macOS arm64, and Linux64) for Selenium WebDriver into your Unit Test Project.

"chromedriver(.exe)" does not appear in Solution Explorer, but it is copied to the output folder from the package source folder when the build process.

NuGet package restoring ready, and no need to commit "chromedriver(.exe)" binary into source code control repository.

> **Warning**  
> Since Selenium WebDriver version 4.6 was released in November 2022 or later, it has contained ["Selenium Manager"](https://www.selenium.dev/blog/2022/introducing-selenium-manager/), which will automatically download the most suitable version and platform WebDriver executable file. So now, **you can run applications that use Selenium and manipulates web browsers without this package.** However, due to compatibility and some offline scenarios, we intend to keep this package for the time being.

## How to install?

For example, enter the following command in a terminal console where the current folder is the project folder.

If you are using Chrome version 159:
