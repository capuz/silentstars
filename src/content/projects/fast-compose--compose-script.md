---
repo: "fast-compose/compose-script"
name: "compose-script"
description: "Live Compose inside static HTML pages, powered by Fast Compos"
readmeQualityOk: true
url: "https://github.com/fast-compose/compose-script"
homepage: "http://fast-compose.github.io/"
language: "Kotlin"
languages: ["Kotlin", "JavaScript"]
languagePcts: [50, 31]
stars: 18
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 6
createdAt: "2026-10-29T23:25:08Z"
lastCommitAt: "2026-12-13T18:14:34Z"
lastReleaseAt: "2026-12-13T18:14:34Z"
status: "newborn"
tags: ["hidden_gem", "funded", "release_machine"]
healthScore: 86
undervaluedScore: 43
maintainers: ["Ma7moud3ly", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/4e6793d65c93e3dd50a2a4b979ee0ce458bfbd931aebfdb534b1bb87b4bf5040/fast-compose/compose-script"
fundingLinks: ["GITHUB:https://github.com/Ma7moud3ly", "KO_FI:https://ko-fi.com/ma7moud3ly"]
---

# Compose Script

**Live Jetpack Compose inside any web page. No build, no server.**

Add one script, write Compose in your HTML, and it renders in the page, powered by
[Fast Compose](https://github.com/fast-compose/fast-compose).

https://github.com/user-attachments/assets/ea07289c-d29d-4f1e-982f-611f6590bdd1

---

## Quick start

Add the library to your page:

```html
<script src="https://cdn.jsdelivr.net/npm/@fast-compose/compose-script@0.4.1/compose-script.js"></script>
```

Then write Compose anywhere in the page:

```html
<script type="text/compose-content">
  var count by remember { mutableStateOf<Int>(0) }
  Button(onClick = { count++ }) { Text("Clicked $count times") }
</script>
```

[Try it live](https://fast-compose.github.io/try/#zhtml=XVBLb8IwDL73V3gRhyIE4Tyl0QTbgROTxmXHNDGio3kocdGqif9O1gwhzRf7k_09ZPH0ut8ePt_f4ES2l5W4N1RGVpBLJB27QJCibtiJKKRnzrVxq69ksO8uceWQuAuWvxxVoqX2NviE_K8vC_0fzGQmBS8g2_HiJ1pvRllVd08aAzaM8PvB194ROmIl3EVF0H5wBO0IES3aFiP8gB1ItT1-kCLcH8XOkazXc7hOpM1A5F3t3bbv9BmafD9pLBZwnWdwyH41m5ZoYFb0qbOY2K_EI3YeS-Ccf3rbDQ&mode=split), and edit the code beside the result.
