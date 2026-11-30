---
repo: "janfri/mini_exiftool"
name: "mini_exiftool"
description: "This library is a wrapper for the Exiftool command-line application (https://exiftool.org) written by Phil Harvey. It provides the full power of Exiftool to Ruby: reading and writing of EXIF-data, IPTC-data and XMP-data. Branch master is for actual development and branch compatibility-version is for compatibility with Ruby 1.8 and exiftool versions prior 7.65."
readmeQualityOk: true
url: "https://github.com/janfri/mini_exiftool"
language: "Ruby"
languages: ["Ruby"]
languagePcts: [100]
stars: 222
forks: 53
openIssues: 0
closedIssues: 31
watchers: 5
contributors: 13
recentReleases: 0
createdAt: "2008-11-10T21:14:53Z"
lastCommitAt: "2026-11-30T19:29:00Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 100
undervaluedScore: 25
maintainers: ["janfri"]
openGraphImageUrl: "https://opengraph.githubassets.com/8f7fe58ae58d0e497db3729c7a710c03193896102039b2cbcedb8329f3dbee40/janfri/mini_exiftool"
---

# MiniExiftool 

**SECURITY HINT Please update to 2.15.0. All older versions have a security issue.**

This library is a wrapper for the ExifTool command-line application
(https://exiftool.org) written by Phil Harvey.
It provides the full power of ExifTool to Ruby: reading and writing of
EXIF-data, IPTC-data and XMP-data.

## Requirements

Ruby 1.9 or higher and an installation of the ExifTool
command-line application at least version 7.65.
If you run on Ruby 1.8 or with a prior exiftool version
install mini_exiftool version 1.x.x.
Instructions for installation you can find under
https://exiftool.org/install.html .

Alternatively Wil Gieseler has bundled a meta-gem that eliminates the
need for a separate ExifTool installation. Have a look at
http://github.com/wilg/mini_exiftool_vendored or
http://rubygems.org/gems/mini_exiftool_vendored .

## Installation

First you need ExifTool (see under Requirements above). Then you can simply
install the gem with
```sh
gem install mini_exiftool
```
or simply add to the following to your Gemfile:
```ruby
gem 'mini_exiftool'
```

If you need to support older versions of Ruby or Exiftool (see Requirements above)
