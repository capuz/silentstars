---
repo: "blueprint-platform/openapi-generics"
name: "openapi-generics"
description: "Preserve generic Java contracts in OpenAPI-generated clients for Spring Boot. Maven Central + Gradle Plugin Portal."
readmeQualityOk: true
url: "https://github.com/blueprint-platform/openapi-generics"
homepage: "https://blueprint-platform.github.io/openapi-generics/"
language: "Java"
languages: ["Java"]
languagePcts: [98]
topics: ["openapi", "openapi-generator", "api-clients", "api-contract", "contract-first", "generics-in-java", "springdoc-openapi", "client-generator", "java", "spring-boot"]
stars: 26
forks: 1
openIssues: 0
closedIssues: 22
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2025-08-26T19:40:05Z"
lastCommitAt: "2026-12-04T19:53:33Z"
lastReleaseAt: "2025-09-29T20:21:23Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 96
undervaluedScore: 64
maintainers: ["bsayli", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1045192298/a104b24b-a645-4e84-81c6-ffee799629de"
discussionCount: 3
---

A generated client can match your JSON and still replace your shared Java response types.
**Keep your envelope and container contracts intact in generated Java clients.**
OpenAPI Generics carries their identity through OpenAPI metadata, then specializes OpenAPI Generator's
Java generation to bind concrete payloads back to those contracts.

[Quickstart](https://github.com/blueprint-platform/openapi-generics/blob/HEAD/docs/first-client.md) · [Documentation](https://blueprint-platform.github.io/openapi-generics/) · [Releases](https://github.com/blueprint-platform/openapi-generics/releases)

## The transformation in 30 seconds

Your Spring MVC endpoint returns a shared Java contract:

```java
ResponseEntity<ServiceResponse<Page<CustomerDto>>> getCustomers() { ... }
```

The server starter projects the **envelope, container and payload identities into OpenAPI**.
The `java-generics-contract` generator reads that metadata and binds the concrete response back to
the shared Java types:

```java
public class ServiceResponsePageCustomerDto
    extends ServiceResponse<Page<CustomerDto>> {}
```
