---
repo: "ChoMinGi/langfuse-otel-java"
name: "langfuse-otel-java"
description: "OpenTelemetry-based Langfuse tracing for Java, Spring AI, and LangChain4j."
readmeQualityOk: true
url: "https://github.com/ChoMinGi/langfuse-otel-java"
homepage: "https://chomingi.github.io/langfuse-otel-java/"
language: "Java"
languages: ["Java"]
languagePcts: [98]
topics: ["ai-agents", "distributed-tracing", "java", "langchain4j", "langfuse", "llm", "llm-observability", "llm-tracing", "observability", "opentelemetry"]
stars: 10
forks: 1
openIssues: 5
closedIssues: 3
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2026-05-09T07:23:16Z"
lastCommitAt: "2026-12-16T02:12:28Z"
lastReleaseAt: "2026-10-18T05:31:42Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 78
undervaluedScore: 58
maintainers: ["ChoMinGi", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1233646497/847cd55e-ecb8-4b53-b15d-4e0e5b818068"
discussionCount: 2
---

# langfuse-otel-java

**Trace Java AI applications in Langfuse with OpenTelemetry.** Follow tool and model calls in one
trace and see token counts when the provider reports them.

[Documentation](https://chomingi.github.io/langfuse-otel-java/) &nbsp; [Quick start](#quick-start) &nbsp; [Spring Boot guide](https://github.com/ChoMinGi/langfuse-otel-java/blob/HEAD/docs/spring-boot.md) &nbsp; [Java API](https://github.com/ChoMinGi/langfuse-otel-java/blob/HEAD/OBSERVATION-API.md) &nbsp; [Discussions](https://github.com/ChoMinGi/langfuse-otel-java/discussions) &nbsp; [Contribute](#contributing) &nbsp; [한국어](https://github.com/ChoMinGi/langfuse-otel-java/blob/HEAD/README.ko.md)

| If you use | Start with |
| --- | --- |
| Spring AI or LangChain4j in Spring Boot | [Spring Boot starter](#spring-boot-dedicated-exporter-quick-start) for automatic tracing of supported model beans |
| A provider SDK or your own async code | [Java core](#standalone-no-spring) for explicit tool and model observations |
| An existing OpenTelemetry SDK | [External mode](#existing-opentelemetry-sdk) with your own exporter |
