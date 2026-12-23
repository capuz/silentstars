---
repo: "semiodesk/trinity-rdf"
name: "trinity-rdf"
description: "Enterprise ready object mapper for developing RDF knowledge graph applications with .NET"
readmeQualityOk: true
url: "https://github.com/semiodesk/trinity-rdf"
language: "C#"
languages: ["C#"]
languagePcts: [99]
topics: ["csharp", "knowledge-graph", "linked-data", "linked-open-data", "rdf", "rdfs", "owl", "virtuoso-opensource", "jena-fuseki"]
stars: 31
forks: 15
openIssues: 37
closedIssues: 30
watchers: 3
contributors: 6
recentReleases: 0
createdAt: "2019-07-01T13:25:05Z"
lastCommitAt: "2026-12-23T10:43:40Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 85
undervaluedScore: 57
maintainers: ["meberl"]
openGraphImageUrl: "https://opengraph.githubassets.com/704399f7545f31aedcf651c27182600236843475789cd63706c1e1b5a8018c2d/semiodesk/trinity-rdf"
---

# Semiodesk.Trinity

An object mapper for RDF knowledge graphs in .NET.

Trinity maps RDFS/OWL vocabulary onto plain C# classes, so you work with objects and LINQ
instead of hand-writing SPARQL and marshalling triples. It runs on top of
[dotNetRDF](https://dotnetrdf.org) and talks to in-memory graphs, SPARQL endpoints, Virtuoso,
GraphDB and Fuseki through one API.

## Quick start

```bash
dotnet add package Semiodesk.Trinity --prerelease
```

Describe your domain as `partial` classes. The RDF terms are the mapping — there is no separate
schema file, and no configuration:

```csharp
using System;
using System.Collections.Generic;
using Semiodesk.Trinity;

[RdfClass("http://xmlns.com/foaf/0.1/Person")]
public partial class Person : Resource
{
    public Person(Uri uri) : base(uri) { }

    [RdfProperty("http://xmlns.com/foaf/0.1/name")]
    public partial string Name { get; set; }

    [RdfProperty("http://xmlns.com/foaf/0.1/age")]
    public partial int Age { get; set; }

    [RdfProperty("http://xmlns.com/foaf/0.1/knows")]
    public partial List<Person> Knows { get; set; }
}
```

Then read and write them like any other objects:
