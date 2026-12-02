---
repo: "michaelschwarz/Ajax.NET-Professional"
name: "Ajax.NET-Professional"
description: "Ajax.NET Professional (AjaxPro) is one of the first AJAX frameworks available for Microsoft ASP.NET and is working with many .NET frameworks starting with v1.1."
readmeQualityOk: true
url: "https://github.com/michaelschwarz/Ajax.NET-Professional"
language: "C#"
languages: ["C#"]
languagePcts: [96]
topics: ["ajax", "ajax-framework", "asp-net", "csharp", "javascript", "json", "ajax-net", "ajax-json", "ajaxnet", "ajaxpro"]
stars: 45
forks: 27
openIssues: 0
closedIssues: 12
watchers: 2
contributors: 4
recentReleases: 0
createdAt: "2017-05-10T13:01:25Z"
lastCommitAt: "2026-12-02T09:23:37Z"
lastReleaseAt: "2023-05-10T08:48:21Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "funded", "fork_magnet"]
healthScore: 100
undervaluedScore: 36
maintainers: ["michaelschwarz"]
openGraphImageUrl: "https://opengraph.githubassets.com/caeaa37049d8e89bbbb79581d347ff6c47bb0bb7e86091c3d3878c8600cf3c77/michaelschwarz/Ajax.NET-Professional"
fundingLinks: ["GITHUB:https://github.com/michaelschwarz"]
---

# Ajax.NET Professional

Ajax.NET Professional (AjaxPro) is one of the first AJAX frameworks available for Microsoft ASP.NET.

The framework will create proxy JavaScript classes that are used on client-side to invoke methods on the web server with full data type support working on all common web browsers including mobile devices. Return your own classes, structures, DataSets, enums,... as you are doing directly in .NET.

## Quick Guide

- Download the latest Ajax.NET Professional
- Add a reference to the AjaxPro.2.dll
- Add following lines to your web.config if you are using Integrated IIS pipeline mode:

```XML
<configuration>
	<location path="ajaxpro">
		<system.webServer>
			<handlers>
				<add name="AjaxPro" verb="GET,POST" path="*.ashx" type="AjaxPro.AjaxHandlerFactory,AjaxPro.2" />
			</handlers>
		</system.webServer>
	</location>
</configuration>
```

- If you are using Classic IIS pipeline mode, then please add following lines:

```XML
<configuration>
	<location path="ajaxpro">
		<system.web>
			<httpHandlers>
				<add verb="GET,POST" path="*.ashx" type="AjaxPro.AjaxHandlerFactory,AjaxPro.2"/>
			</httpHandlers>
		</system.web>
	</location>
</configuration>
```
