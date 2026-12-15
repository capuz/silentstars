---
repo: "opendocument-app/OpenDocument.core"
name: "OpenDocument.core"
description: "C++ library that renders office documents and PDFs to HTML, and edits and saves ODF and OOXML. Bindings for Android, iOS, Python and WebAssembly."
readmeQualityOk: true
url: "https://github.com/opendocument-app/OpenDocument.core"
homepage: "https://opendocument.app/"
language: "C++"
languages: ["C++"]
languagePcts: [79]
topics: ["cpp", "opendocument", "android", "conan", "document-conversion", "document-viewer", "docx", "html", "ios", "iwork"]
stars: 48
forks: 14
openIssues: 17
closedIssues: 226
watchers: 1
contributors: 8
recentReleases: 0
createdAt: "2018-11-01T12:09:20Z"
lastCommitAt: "2026-12-15T09:57:00Z"
lastReleaseAt: "2024-08-04T15:13:31Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "funded"]
healthScore: 98
undervaluedScore: 59
maintainers: ["andiwand", "odr-release[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/3b9078e9ff331f50a6f6e2bdc8ab4c48c6eca022604d0b7912a8423c20741f91/opendocument-app/OpenDocument.core"
fundingLinks: ["GITHUB:https://github.com/opendocument-app"]
---

# OpenDocument.core

A C++ library that reads documents and renders them to HTML, and edits and
saves the office formats. It is the engine behind
[OpenDocument Reader](https://opendocument.app/) on
[Android](https://github.com/opendocument-app/OpenDocument.droid) and
[iOS](https://github.com/opendocument-app/OpenDocument.ios).

```cpp
#include <odr/html.hpp>
#include <odr/odr.hpp>

#include <iostream>

const odr::DecodedFile file = odr::open("document.odt");
const odr::HtmlService service = odr::html::translate(file, odr::HtmlConfig());
const odr::Html html = service.bring_offline("output-dir");
for (const odr::HtmlPage &page : html.pages()) {
  std::cout << page.name << ": " << page.path << '\n';
}
```

An editable page records the user's edits as an op log, and
`Document::edit` replays it onto the file before a save. See the
[editing design](https://github.com/opendocument-app/OpenDocument.core/blob/HEAD/docs/design/editing.md).
