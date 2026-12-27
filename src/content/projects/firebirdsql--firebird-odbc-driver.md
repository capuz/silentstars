---
repo: "FirebirdSQL/firebird-odbc-driver"
name: "firebird-odbc-driver"
description: "Firebird ODBC driver"
readmeQualityOk: true
url: "https://github.com/FirebirdSQL/firebird-odbc-driver"
homepage: "https://firebirdsql.org/en/odbc-driver/"
language: "C++"
languages: ["C++"]
languagePcts: [84]
topics: ["firebird", "odbc", "odbc-driver"]
stars: 95
forks: 22
openIssues: 22
closedIssues: 260
watchers: 12
contributors: 18
recentReleases: 5
createdAt: "2017-10-21T11:49:44Z"
lastCommitAt: "2026-12-27T10:35:41Z"
lastReleaseAt: "2026-12-27T01:31:28Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "release_machine"]
healthScore: 98
undervaluedScore: 55
maintainers: ["mariuz"]
openGraphImageUrl: "https://opengraph.githubassets.com/850367bff0fb8a22054831d8f826e01d4ec914601faef12b0c29808b54a7107d/FirebirdSQL/firebird-odbc-driver"
---

# firebird-odbc-driver

Firebird ODBC driver for Firebird 3.0 and later.

## Downloads

Download the latest release from the [GitHub Releases](https://github.com/FirebirdSQL/firebird-odbc-driver/releases) page.

| Platform | Files |
|----------|-------|
| Windows x64 | `.msi` installer, `.zip` archive |
| Linux x64 | `.tar.gz` archive |
| macOS 12 and later, Apple silicon (arm64) | `.tar.gz` archive |

### Installing on macOS

There is no package for Macs with an Intel processor. The driver can be [built](#building) on them, but this isn't tested.

The driver needs [unixODBC](https://www.unixodbc.org/) from [Homebrew](https://brew.sh/) and the [Firebird](https://firebirdsql.org/en/downloads/) client library:

```bash
brew install unixodbc
sudo mkdir -p /usr/local/lib/odbc
sudo cp libOdbcFb.dylib /usr/local/lib/odbc/
sudo xattr -c /usr/local/lib/odbc/libOdbcFb.dylib   # it is not notarized by Apple
odbcinst -i -d -f odbcinst.ini.sample
```

The client library of the official Firebird installer is found automatically. For any other, set `CLIENT` to its full path.
