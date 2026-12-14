---
repo: "BernhardAngerer/simple-speedtest-client"
name: "simple-speedtest-client"
description: "A Java library and CLI tool for measuring internet bandwidth using speedtest.net"
readmeQualityOk: true
url: "https://github.com/BernhardAngerer/simple-speedtest-client"
language: "Java"
languages: ["Java"]
languagePcts: [100]
topics: ["speedtest", "speedtest-cli", "java-library", "java", "java-17", "maven"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 1
recentReleases: 1
createdAt: "2021-11-02T19:15:38Z"
lastCommitAt: "2026-12-14T10:02:20Z"
lastReleaseAt: "2026-09-24T14:14:42Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 93
undervaluedScore: 82
maintainers: ["BernhardAngerer", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/6ccc35397b330e3f8d11251aa46b2c3d215ce750a75cad562f55f4489bb3ea81/BernhardAngerer/simple-speedtest-client"
---

# ⏱️ Simple Speedtest-Client

A **Java library and CLI** tool for measuring internet bandwidth using [speedtest.net](https://www.speedtest.net/).  
This is a lightweight Java-based implementation inspired by [Matt Martz’s speedtest-cli](https://github.com/sivel/speedtest-cli).

## ✅ Features

- Perform download, upload, and latency tests
- (Auto-) Select best server based on ping
- Share result as a Speedtest.net image
- Use as a CLI or embed as a Java library

## 🧰 Requirements
- Java 17+
- Maven

## ⚙️ Build Instructions
To build the project and create a JAR file:
```bash
mvn clean install
```
The JAR will be located in target/, e.g.:
```bash
target/simple-speedtest-client-3.0.1.jar
```

## 🚀 Usage

### 💻 CLI Usage
To run the CLI client:
```bash
java -jar simple-speedtest-client-3.0.1.jar
```
