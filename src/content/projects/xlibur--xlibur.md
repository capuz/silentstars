---
repo: "XLibur/XLibur"
name: "XLibur"
description: ".NET library to read/write/edit Microsoft Excel format files"
readmeQualityOk: true
url: "https://github.com/XLibur/XLibur"
language: "C#"
languages: ["C#"]
languagePcts: [100]
topics: ["dotnet", "dotnet-core", "excel", "spreadsheet", "xlsxreader", "xlsxwriter"]
stars: 6
forks: 2
openIssues: 8
closedIssues: 416
watchers: 1
contributors: 97
recentReleases: 0
createdAt: "2026-03-14T05:03:21Z"
lastCommitAt: "2026-12-16T14:44:09Z"
lastReleaseAt: "2026-09-13T11:18:07Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 69
maintainers: ["jafin", "dependabot[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1181403043/eef8b386-fd56-4287-aa56-5b969d096947"
discussionCount: 3
---

# XLibur

XLibur is a .NET library for reading, manipulating, and writing Excel 2007+, Excel 365 (.xlsx, .xlsm) files.

📖 **[Documentation](https://xlibur.github.io/XLibur/)** ·
[Getting Started](https://xlibur.github.io/XLibur/getting-started) ·
[Migration from ClosedXML](#migration-from-closedxml) ·
[Benchmarks](https://jafin.github.io/XLBench/charts.html)

## Install

The recommended package is **`XLibur.Bundle`**, which installs the core library together with the
default font engine and behaves like ClosedXML out of the box:

```sh
dotnet add package XLibur.Bundle
```

Or via the Package Manager console:

```sh
PM> Install-Package XLibur.Bundle
```

## Quick start

XLibur lets you create and manipulate Excel files without Excel installed — a common use case is
generating reports on a web server.

```csharp
using (var workbook = new XLWorkbook())
{
    var worksheet = workbook.Worksheets.Add("Sample Sheet");
    worksheet.Cell("A1").Value = "Hello World!";
    worksheet.Cell("A2").FormulaA1 = "=MID(A1, 7, 5)";
    workbook.SaveAs("HelloWorld.xlsx");
}
```

More in the [Getting Started guide](https://xlibur.github.io/XLibur/getting-started).
