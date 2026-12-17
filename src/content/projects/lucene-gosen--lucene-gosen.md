---
repo: "lucene-gosen/lucene-gosen"
name: "lucene-gosen"
description: "Japanese analysis for Apache Lucene/Solr"
readmeQualityOk: true
url: "https://github.com/lucene-gosen/lucene-gosen"
language: "Java"
languages: ["Java"]
languagePcts: [99]
stars: 35
forks: 14
openIssues: 12
closedIssues: 12
watchers: 9
contributors: 6
recentReleases: 1
createdAt: "2014-10-01T01:56:51Z"
lastCommitAt: "2026-12-17T10:20:24Z"
lastReleaseAt: "2026-12-11T04:36:53Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 85
undervaluedScore: 33
maintainers: ["hkazuakey"]
openGraphImageUrl: "https://opengraph.githubassets.com/26c42a0967e49bbfc6f4c9b183c72783adb4bce27344f85e14c0175f04952dd8/lucene-gosen/lucene-gosen"
---

## Requirements

* Java 21 or later (tested with JDK 21)
* Apache Lucene / Solr 10.x

## Download from Maven Central

* group id : com.github.lucene-gosen
* artifact id : lucene-gosen

There are three types of jar files:

* lucene-gosen-\<version>.jar : Only java library, not include dictionary.
* lucene-gosen-\<version>-ipadic.jar : Java library with IPA dictionary.
* lucene-gosen-\<version>-naist-chasen.jar : Java library with Naist Chasen dictionary

## Installation With Apache Solr 10.x:

1. Download jar file from Maven Central Repository
2. Create <your_solr_home>/<collection_dir>/lib and put this jar file in it.
3. Copy stopwords_ja.txt and stoptags_ja.txt into <your_solr_home>/<collection_dir>/conf/lang
4. Add "text_ja_gosen" fieldtype: see example/schema.xml.snippet for example configuration.

Please refer to `example/` for an example japanese configuration with comments explaining
   what the various configuration options are.
