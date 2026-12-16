---
repo: "rodneyviana/netext"
name: "netext"
description: "WinDbg extension for data mining managed heap. It also includes commands to list http request, wcf services, WIF tokens among others"
readmeQualityOk: true
url: "https://github.com/rodneyviana/netext"
homepage: "http://blogs.msdn.microsoft.com/rodneyviana"
language: "C#"
languages: ["C#", "C"]
languagePcts: [55, 26]
topics: ["windbg-extension", "debugging-tool"]
stars: 254
forks: 39
openIssues: 4
closedIssues: 20
watchers: 18
contributors: 3
recentReleases: 0
createdAt: "2017-04-19T15:36:09Z"
lastCommitAt: "2026-12-16T01:00:01Z"
lastReleaseAt: "2020-05-18T17:31:24Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 78
undervaluedScore: 25
maintainers: ["lasherer", "rodneyviana"]
openGraphImageUrl: "https://opengraph.githubassets.com/d485862f79cd5a7f12fdd580f2ab4873968e73cd38524a320e738bd25961b5ff/rodneyviana/netext"
---

# UPDATE
**Now supporting Linux dump files!**

# LATEST VERSION: 3.0.13.5000  [here](https://github.com/rodneyviana/netext/releases)
# Description
*Getting started*
- Open WinDBG. Load netext
- Make sure you open the appropriate 32-bits or 64-bits extension (32-bits dumps require winbg 32-bits and netext 32-bits)
- For detailed help, run: 
".browse !whelp"
- Run: "[!windex](#windex) -tree" and follow the instructions
- All the rest will be intuitive
- For scripts, see [!wfrom](#wfrom) and [!wselect](#wselect)
- Download the training material here: [https://netext.codeplex.com/releases/view/611486] - Training material is NOW up-to-date.


*Common Resources*
[List of available commands](#menu)
[Examples](#examples)

You can do select like queries to .NET objects including sublevel fields.


For example, to get the url of a HttpContext it is necessary to
1. !do the httpcontext instance, get address of _request
2. !do the HttpRequest instance, get the address of _url
3. !do the URI instance, get the address of m_String
4. !do the instance of the string object.
