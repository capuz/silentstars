---
repo: "metasta/shinjigen-glyph"
name: "shinjigen-glyph"
description: "shinjigen-ipamj kanji glyph correspondence table"
originalDescription: "shinjigen-ipamj kanji glyph correspondence table"
descriptionLang: "ja"
readmeQualityOk: true
url: "https://github.com/metasta/shinjigen-glyph"
language: "Python"
languages: ["Python"]
languagePcts: [99]
stars: 5
forks: 0
openIssues: 0
closedIssues: 4
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2016-02-22T01:38:05Z"
lastCommitAt: "2026-12-26T23:29:51Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 90
undervaluedScore: 77
maintainers: ["metasta"]
openGraphImageUrl: "https://opengraph.githubassets.com/20e3ef286bef7a10b277ed7dedb80790dd7d12997dff2e6eb0d7f6a582dba6c3/metasta/shinjigen-glyph"
---

# 新字源字形表 (Shinjigen Glyph Correspondence Table)

This is a table of the glyph forms shown in 『角川 新字源 改訂版』 (Kadokawa Shinjigen, Revised Edition; eds. Ogawa Tamaki, Nishida Taichirō, and Akatsuka Tadashi; Kadokawa Shoten, revised 24th printing, January 20, 1997), arranged in lookup-number order. You can look up headword characters and their variant forms, the corresponding MJ character graphic names, and notes about glyph forms.

Of the 10,021 entries, 7,272 are headwords and new forms combined, and 2,749 are old forms, original forms, ancient forms, alternate forms, vulgar forms, and erroneous forms attached to them. 「誤字」 (erroneous form) is also the dictionary's own classification. The distinction between new and old forms follows the base text, so it may differ from the treatment after the 2010 revision of the Jōyō kanji list.

## Looking up glyphs

Run the following command in the repository root, then open the generated `build/shinjigen.html` in a browser. Generation uses only the Python 3.9+ standard library. When viewing, you can search using only this HTML file.

```sh
python3 shinjigen.py build
```
