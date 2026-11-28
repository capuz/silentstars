---
repo: "opendocument-app/OpenDocument.core"
name: "OpenDocument.core"
description: "C++ library that translates office documents to HTML"
readmeQualityOk: true
url: "https://github.com/opendocument-app/OpenDocument.core"
language: "C++"
languages: ["C++"]
languagePcts: [83]
topics: ["cpp", "opendocument"]
stars: 45
forks: 14
openIssues: 22
closedIssues: 213
watchers: 1
contributors: 8
recentReleases: 0
createdAt: "2018-11-01T12:09:20Z"
lastCommitAt: "2026-11-28T12:08:13Z"
lastReleaseAt: "2024-08-04T15:13:31Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "funded"]
healthScore: 97
undervaluedScore: 57
maintainers: ["andiwand", "hkiam", "odr-release[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/9d4d6d8b94e82fa64ebaab25ee2b5356217800376c583ab4ea85a5c05c6efd0a/opendocument-app/OpenDocument.core"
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
