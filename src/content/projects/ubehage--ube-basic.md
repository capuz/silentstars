---
repo: "Ubehage/UBE-Basic"
name: "UBE-Basic"
description: "A cross-platform compiler for the language of Visual Basic 6, making native 64-bit programs. Written in VB6."
readmeQualityOk: true
url: "https://github.com/Ubehage/UBE-Basic"
language: "Visual Basic 6.0"
languages: ["Visual Basic 6.0", "VBA", "HTML"]
languagePcts: [40, 37, 20]
topics: ["64-bit", "basic", "compiler", "llvm", "vb", "visualbasic", "vb6", "vb6-source", "visual-basic", "linux"]
stars: 10
forks: 2
openIssues: 1
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2026-10-15T22:15:03Z"
lastCommitAt: "2026-12-31T09:44:21Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 70
undervaluedScore: 37
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/7e9e90b1fa0571fe6e149e51fb433d6a845e153a016c8db98bf169739e99a39e/Ubehage/UBE-Basic"
fundingLinks: ["GITHUB:https://github.com/Ubehage", "CUSTOM:https://paypal.me/Ubehage"]
---

**UBE** (Ube's Basic Experiment) is a 64-bit development suite for the language of Visual Basic 6. Its compiler,
**UBE-Basic**, turns VB6 code into small, fast, native programs for Windows and Linux. The compiler is written in its own
language and builds itself.

```vb
Option Explicit
Option Console

Function CountPrimes(ByVal First As Long, ByVal Last As Long) As Long
    Dim n As Long, d As Long, found As Long
    For n = First To Last
        For d = 2 To Sqr(n)
            If n Mod d = 0 Then Exit For
        Next
        If d > Sqr(n) And n > 1 Then found = found + 1
    Next
    CountPrimes = found
End Function

Sub Main()
    Dim a As Thread, b As Thread
    Set a = CallNew CountPrimes(1, 1000000)            ' runs on a thread of its own
    Set b = CallNew CountPrimes(1000001, 2000000)
    a.Wait
    b.Wait
    Console.Show
    Console.WriteLine a.Result + b.Result & " primes below two million"
End Sub
```

```
ubec Primes.bas Primes.exe
ubec Primes.bas Primes -target linux
```

The result is a single file of about 110 KB on Windows and 115 KB on Linux. There is nothing to install with it.
