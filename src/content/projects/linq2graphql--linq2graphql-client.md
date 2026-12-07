---
repo: "Linq2GraphQL/Linq2GraphQL.Client"
name: "Linq2GraphQL.Client"
description: "A straightforward Linq to GraphQL Client"
readmeQualityOk: true
url: "https://github.com/Linq2GraphQL/Linq2GraphQL.Client"
homepage: "https://linq2graphql.com"
language: "C#"
languages: ["C#"]
languagePcts: [99]
topics: ["client", "csharp", "graphql", "linq-to-graphql", "graphql-client", "linq2graphql"]
stars: 12
forks: 3
openIssues: 0
closedIssues: 20
watchers: 1
contributors: 7
recentReleases: 0
createdAt: "2023-10-14T09:57:28Z"
lastCommitAt: "2026-12-07T10:32:05Z"
lastReleaseAt: "2024-02-02T08:11:19Z"
status: "thriving"
tags: []
healthScore: 97
undervaluedScore: 77
maintainers: ["joadan", "ricred", "magahl"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/704855554/6eb158ec-c8b0-4f6d-9a99-d5b197064436"
---

# Introduction

Linq2GraphQL generates C# classes from the GraphQL schema and and togheter with the nuget package Linq2GraphQL.Client it
makes it possible to query the server using Linq expressions.

A simple query that will get the first 10 orders with the primitive properties of orders and the connected customer.

```cs
var orders = await sampleClient
    .Query
        .Orders(first: 10)
        .Include(e => e.Orders.Select(e => e.Customer))
        .Select(e => e.Orders)
        .ExecuteAsync();
```

A example mutation where we add a new customer and return the Customer Id.

```cs
 var customerId = await sampleClient
     .Mutation
     .AddCustomer(new CustomerInput
     {
         CustomerId = Guid.NewGuid(),
         CustomerName = "New Customer",
         Status = CustomerStatus.Active
     })
     .Select(e=> e.CustomerId)
     .ExecuteAsync();
```     

# Getting Started

## Generate Client code

There are two options to generate the client code from the GraphQL schema.
Use the online tool to <a href="https://linq2graphql.com/generate-client"> generate</a> or install
Linq2GraphQL.Generator as a tool.

Install/Update Tool:
