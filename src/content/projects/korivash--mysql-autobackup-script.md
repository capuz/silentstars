---
repo: "Korivash/mySQL-Autobackup-script"
name: "mySQL-Autobackup-script"
description: "Nightly MySQL and MariaDB backups for Windows and Linux: dated files, old ones cleaned up, a broken dump never counts"
readmeQualityOk: true
url: "https://github.com/Korivash/mySQL-Autobackup-script"
language: "PowerShell"
languages: ["PowerShell", "Batchfile"]
languagePcts: [60, 40]
topics: ["backup", "mysql", "windows", "automation", "batch-script", "database-backup", "mariadb", "mysqldump", "bash", "linux"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 1
createdAt: "2023-06-11T18:45:40Z"
lastCommitAt: "2026-12-27T07:44:28Z"
lastReleaseAt: "2026-12-27T07:45:06Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 65
undervaluedScore: 38
maintainers: ["Korivash"]
openGraphImageUrl: "https://opengraph.githubassets.com/d2666dde250d22056db31783c5fc89e6c080a715f3e65e3ee53d5e972dfe892c/Korivash/mySQL-Autobackup-script"
---

# MySQL and MariaDB autobackup for Windows and Linux

There are two kinds of server owners: those who have backups, and those who are about to want some.

This dumps your MySQL or MariaDB database into a dated `.sql` file: a batch file on Windows, a bash script on Linux. Put it on a schedule once and forget about it, in the good way.

- **One double-click, one file:** `shop_2026-12-26_03-00-00.sql`
- **One database or all of them**
- **Cleans up after itself:** deletes backups older than the number of days you choose, and only after a new backup has worked
- **A broken dump is never saved as a backup.** If `mysqldump` fails, you get an error in the log instead of half a file that looks fine
- **Finds `mysqldump` or `mariadb-dump` for you** in the usual places
- **Zips the result** if you want that, with 7-Zip on Windows and gzip on Linux

[Windows](#windows) · [Linux](#linux) · [Settings](#settings) · [Getting your data back](#getting-your-data-back) · [When it does not work](#when-it-does-not-work)

## Windows

You need Windows 10, 11 or Server 2016 and newer, and a MySQL or MariaDB database you can log in to.
