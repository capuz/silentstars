---
repo: "GowthamKudupudi/Texject"
name: "Texject"
description: "Fast, lite, thread-safe C++ parser for JSON compatible minified format named texject"
readmeQualityOk: true
url: "https://github.com/GowthamKudupudi/Texject"
homepage: "https://texject.ferryfair.com"
language: "C++"
languages: ["C++"]
languagePcts: [94]
topics: ["fast", "json-parser", "lite", "thread-safe"]
stars: 7
forks: 2
openIssues: 2
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-09-12T21:14:54Z"
lastCommitAt: "2027-01-02T05:25:38Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 68
undervaluedScore: 45
maintainers: ["GowthamKudupudi", "Necktwi"]
openGraphImageUrl: "https://opengraph.githubassets.com/10ac4054912d13b4161b3f9aeeff0b97fceba8174f22fabe4d7909c8a32a713e/GowthamKudupudi/Texject"
promoted: true
postedAt: "2027-01-01T01:55:04.853Z"
---

Texject

**It's not just a fast C++ JSON parser!**

With its intuitive C++ subscript operator, Texject goes beyond JSON to provide an extensible data language and C++ framework for structured data, making it
easy to read, access, modify and persist data.

The name Texject is coined from "text object".

Texjects are JSON-like data files with extensions such as `.txj`, `.obj.txj`, `.arr.txj`, `.set.txj`, `.oob.txj`, `.num.txj`, `.str.txj`, and more.

- `example.txj`:
```TXJ
{
	firstName: "John",
	lastName: "Doe"
}
```
- This can also be written into the file `example.obj.txj` as:
```TXJ
firstName: "John",
lastName: "Doe"
```
- Supported containers:
  - `obj`: Object, order of key value pairs not retained; enclosure: `{}`
  - `oob`: OrderedOBject, order of pairs is preserverd; enclosure: `[]`
  - `arr`: Array, simple array of Texjects; enclosure: `[]`
  - `set`: Set, duplicate members are discarded; enclosure: `{}`
- Baic types: numbers, strings, boolean, binary, xml, time stamps.
- When serialized to JSON, maximum compatible features are put into JSON and
  remaining that can not be JSONed are cleanly discarded.
- **Its fast, lite and thread-safe!**
