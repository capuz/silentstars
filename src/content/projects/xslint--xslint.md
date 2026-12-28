---
repo: "xslint/xslint"
name: "xslint"
description: "XSL Linter"
readmeQualityOk: true
url: "https://github.com/xslint/xslint"
homepage: "https://xslint.github.io/xslint/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [90]
topics: ["cli", "linter", "static-analysis", "xpath", "xsl", "xslt"]
stars: 10
forks: 4
openIssues: 23
closedIssues: 655
watchers: 3
contributors: 6
recentReleases: 0
createdAt: "2025-01-07T14:09:58Z"
lastCommitAt: "2026-12-28T13:05:08Z"
lastReleaseAt: "2026-07-26T15:37:14Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 99
undervaluedScore: 79
maintainers: ["maxonfjvipon", "rultor"]
openGraphImageUrl: "https://opengraph.githubassets.com/291df2088f511c8a87045e3860ba6d731fee11e4cab97032d91644d5845c60d3/xslint/xslint"
---

# xslint

Catch the bugs in your XSLT stylesheets before they ship.

Run it on your stylesheets, no install needed:

```bash
npx @maxonfjvipon/xslint@0.8.0 path/to/stylesheets
```

Given a stylesheet like this:

```xml
<?xml version="1.0"?>
<xsl:stylesheet version="2.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform" xmlns:my="urn:my">
  <xsl:function name="my:slug">
    <xsl:param name="text"/>
    <xsl:sequence select="lower-case(translate($text, ' ', '-'))"/>
  </xsl:function>
  <xsl:template match="/">
    <xsl:apply-templates select="library/book"/>
  </xsl:template>
  <xsl:template match="book">
    <xsl:param name="title" select="title"/>
    <xsl:param name="title" select="@title"/>
    <h1><xsl:value-of select="$subtitle"/></h1>
  </xsl:template>
</xsl:stylesheet>
```

xslint reports what a processor refuses and what nothing ever runs, each at its
exact line and column:
