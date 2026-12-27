---
repo: "sunwu51/swapper"
name: "swapper"
description: "jvm diagnose tool by swapping bytecode"
readmeQualityOk: true
url: "https://github.com/sunwu51/swapper"
homepage: "https://www.bilibili.com/video/BV1TmWWeYEie"
language: "Java"
languages: ["Java"]
languagePcts: [99]
topics: ["bytecode", "hotswap", "jvm", "debugging-tool", "attach", "javassist", "diagnose", "asm"]
stars: 90
forks: 21
openIssues: 0
closedIssues: 18
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2023-11-26T15:44:38Z"
lastCommitAt: "2026-12-27T15:43:10Z"
lastReleaseAt: "2024-08-02T15:10:54Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 85
undervaluedScore: 34
maintainers: ["sunwu51"]
openGraphImageUrl: "https://opengraph.githubassets.com/cdbbeec8e37580a5e8b588787220fb72f76bb348f12ed2f859edef702b19a51f/sunwu51/swapper"
---

# JVM ByteSwap Tool

A tool that can hot swap the class byte code while jvm is running. Very suitable for `SpringBoot framework`.

Based on the jvm instrumentation tech, ASM, javassist and JVMTI.

## Try it in your browser

[Open the live playground](https://sunwu51.github.io/swapper/).

Run Alpine Linux, Spring Boot and Swapper inside your browser. Follow the attach process in the collapsible webshell, then use the live Web UI alongside it. No local JDK installation required. Use recent Chrome or Edge; the first startup may take several minutes.

# Usage
Download `swapper.jar` from the [release](https://github.com/sunwu51/JVMByteSwapTool/releases) page.

Make sure you have a JDK >= 1.8.
```bash
$ java -jar swapper.jar

// All of the java processes will be listed
// Choose the pid you want to attach
// Then the backend service will start
```

If you want to change the HTTP server port or WebSocket port:
```bash
$ java -jar -Dw_http_port=9999 -Dw_ws_port=19999 swapper.jar
```

## Web UI
After `swapper.jar` starts, visit `http://localhost:8000` and use the Web UI.

Now you can enjoy the functionalities of swapper tool.
