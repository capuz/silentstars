---
repo: "AlCalzone/jsonl-db"
name: "jsonl-db"
description: "Simple JSONL-based key-value store"
readmeQualityOk: true
url: "https://github.com/AlCalzone/jsonl-db"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [96]
stars: 18
forks: 3
openIssues: 5
closedIssues: 9
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2020-04-24T08:52:19Z"
lastCommitAt: "2026-12-07T12:29:35Z"
lastReleaseAt: "2022-02-09T15:37:42Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "funded"]
healthScore: 80
undervaluedScore: 36
maintainers: ["renovate[bot]", "AlCalzone", "GermanBluefox"]
openGraphImageUrl: "https://opengraph.githubassets.com/f099b0826dd66c55a016baa105185ddba9aad2db282e899b8fe04fff54eae548/AlCalzone/jsonl-db"
fundingLinks: ["GITHUB:https://github.com/AlCalzone", "CUSTOM:https://paypal.me/dgriesel"]
---

# jsonl-db

Simple JSONL-based key-value store. Uses an append-only file to store the data. With support for database dumps and compressing the db file.

## Usage

Load the module:

```ts
import { DB } from "@alcalzone/jsonl-db";
```

Open or create a database file and use it like a  [`Map`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map)

```ts
// Open
const db = new DB("/path/to/file");
await db.open();
// db.isOpen is now true

// and use it
db.set("key", value);
db.delete("key");
db.clear();
if (db.has("key")) {
	result = db.get("key");
}
// ...forEach, keys(), entries(), values(), ...
```

### Handling invalid data

If corrupt data is encountered while opening the DB, the call to `open()` will be rejected. If this is to be expected, use the options parameter on the constructor to turn on forgiving behavior:
```ts
const db = new DB("/path/to/file", { ignoreReadErrors: true });
await db.open();
```
**Warning:** This may result in inconsistent data since invalid lines are silently ignored.
