---
repo: "michalpobuta/NativeBinding"
name: "NativeBinding"
description: "automated native binding to .net maui"
readmeQualityOk: true
url: "https://github.com/michalpobuta/NativeBinding"
language: "Objective-C"
languages: ["Objective-C"]
languagePcts: [82]
stars: 14
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-03-02T16:50:32Z"
lastCommitAt: "2026-11-30T15:19:27Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 21
maintainers: ["michalpobuta"]
openGraphImageUrl: "https://opengraph.githubassets.com/89d399c13fa196ba6a96b551f3409aba774879e9dff1512a17c55a25160c644d/michalpobuta/NativeBinding"
---

# NativeBinding

**Declare a native library in your `.csproj`. `dotnet build` gives you the C# binding.**

No binding project to maintain, no hand-written `ApiDefinition.cs`, no `Metadata.xml`. One line per library, for
**iOS** (Swift packages, including vendor SDKs that ship as binary frameworks) and **Android** (Maven libraries), in
.NET MAUI and in plain .NET for iOS / Android apps.

```xml

<NativeBindingSwiftPackage Include="https://github.com/guoyingtao/Mantis" Version="3.1.1" Products="Mantis" />

<NativeBindingMavenDependency Include="io.coil-kt.coil3:coil" Version="3.6.3" />
```

```csharp
// iOS: a Swift screen presented from C#, its Swift delegate implemented in C#
var crop = MantisGlobals.CropViewController(image);
crop.Delegate = handler;
rootViewController.PresentViewController(crop, true, null);

// Android: a Kotlin suspend function as an awaitable, cancellable Task
IImageResult result = await loader.ExecuteAsync(request, cancellationToken);
```
