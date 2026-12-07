---
repo: "lambdaworks/zio-elasticsearch"
name: "zio-elasticsearch"
description: "Type-safe, ZIO-native Elasticsearch client for Scala 2 & 3 - streaming, bulk, aggregations, kNN search."
readmeQualityOk: true
url: "https://github.com/lambdaworks/zio-elasticsearch"
homepage: "https://lambdaworks.github.io/zio-elasticsearch/"
language: "Scala"
languages: ["Scala"]
languagePcts: [99]
topics: ["zio", "elasticsearch", "elasticsearch-client", "functional-programming", "knn", "scala", "scala3", "search", "type-safe", "vector-search"]
stars: 66
forks: 20
openIssues: 26
closedIssues: 78
watchers: 9
contributors: 25
recentReleases: 1
createdAt: "2022-08-07T09:04:07Z"
lastCommitAt: "2026-12-07T12:32:38Z"
lastReleaseAt: "2026-11-18T15:53:49Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem"]
healthScore: 94
undervaluedScore: 54
maintainers: ["scala-steward", "dbulaja98", "drmarjanovic"]
openGraphImageUrl: "https://opengraph.githubassets.com/946569b072f74f092eb8d24ee9dd5f1470615a10a448d8ff5c531e065064f090/lambdaworks/zio-elasticsearch"
---

# ZIO Elasticsearch

**A type-safe, streaming, ZIO-native Elasticsearch client for Scala.** You write queries against your own case classes, and the compiler catches misspelled fields and values of the wrong type before Elasticsearch ever sees them.

[Documentation](https://lambdaworks.github.io/zio-elasticsearch/) · [API reference](https://javadoc.io/doc/io.lambdaworks/zio-elasticsearch_3) · [Example app](https://github.com/lambdaworks/zio-elasticsearch/blob/HEAD/modules/example)

```scala
final case class User(name: String, age: Int)

object User {
  implicit val schema: Schema.CaseClass2[String, Int, User] = DeriveSchema.gen[User]
  val (name, age) = schema.makeAccessors(FieldAccessorBuilder)
}

// User.age is a Field[User, Int]: `.gte("18")` or a misspelled field doesn't compile
val adults: RIO[Elasticsearch, Chunk[User]] =
  Elasticsearch
    .execute(ElasticRequest.search(IndexName("users"), ElasticQuery.range(User.age).gte(18)))
    .documentAs[User]
```
