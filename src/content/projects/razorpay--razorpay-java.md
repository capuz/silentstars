---
repo: "razorpay/razorpay-java"
name: "razorpay-java"
description: "Razorpay Java SDK"
readmeQualityOk: true
url: "https://github.com/razorpay/razorpay-java"
homepage: "https://mvnrepository.com/artifact/com.razorpay/razorpay-java"
language: "Java"
languages: ["Java"]
languagePcts: [100]
stars: 76
forks: 88
openIssues: 27
closedIssues: 45
watchers: 180
contributors: 50
recentReleases: 0
createdAt: "2016-08-24T07:59:09Z"
lastCommitAt: "2026-12-23T10:40:33Z"
lastReleaseAt: "2018-08-22T07:10:49Z"
status: "watched"
tags: ["legacy_hero", "community_watch", "fork_magnet"]
healthScore: 64
undervaluedScore: 33
maintainers: ["agrstuti", "richeshgupta", "ankitdas13"]
openGraphImageUrl: "https://avatars.githubusercontent.com/u/7713209?s=400&v=4"
---

# Razorpay Java SDK

Official java bindings for the [Razorpay API](https://docs.razorpay.com/docs/payments).

## Documentation

Documentation of Razorpay's API and their usage is available at <https://docs.razorpay.com>

## Requirements

Java 1.8 or later

Mock Tests Support till Java 1.8

## Installation

### Maven users

Add this dependency to your project's POM:

```xml
<dependency>
 <groupId>com.razorpay</groupId>
 <artifactId>razorpay-java</artifactId>
 <version>1.4.11</version>
</dependency>
```

### Gradle users

Add this dependency to your project's build file:

```groovy
implementation "com.razorpay:razorpay-java:1.4.11"
```

## Usage
`RazorpayClient` can be instantiated via two ways:

### Using Private Auth
Instantiate `RazorpayClient` with `key_id` & `key_secret`. You can obtain the keys from the dashboard app <https://dashboard.razorpay.com/#/app/keys>

```java
// Initialize client
RazorpayClient instance = new RazorpayClient("key_id", "key_secret");
```
* Add custom headers to request (optional). Headers apply only to this client instance.
```java
Map<String, String> headers = new HashMap<String, String>();
razorpayClient.addHeaders(headers);
```
