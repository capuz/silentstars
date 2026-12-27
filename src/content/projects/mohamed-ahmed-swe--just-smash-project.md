---
repo: "Mohamed-Ahmed-SWE/Just_Smash_Project"
name: "Just_Smash_Project"
description: "A cashier program for a burger restaurant, with live totals and a receipt that prints."
readmeQualityOk: true
url: "https://github.com/Mohamed-Ahmed-SWE/Just_Smash_Project"
language: "Java"
languages: ["Java"]
languagePcts: [100]
topics: ["cashier", "desktop-app", "flatlaf", "java", "junit", "maven", "point-of-sale", "swing"]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2025-06-08T03:09:01Z"
lastCommitAt: "2026-12-27T12:42:22Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 36
maintainers: ["Mohamed-Ahmed-SWE"]
openGraphImageUrl: "https://opengraph.githubassets.com/1a989cd499ad9ec745c9669938ac0eecdbabe45a08352deb79abc3f957840947/Mohamed-Ahmed-SWE/Just_Smash_Project"
---

# Just Smash

A cashier program (point of sale) for a burger restaurant called Just Smash. It is a desktop program written in Java with Swing and [FlatLaf](https://www.formdev.com/flatlaf/).

## Demo video

https://github.com/user-attachments/assets/257a8199-a7c3-4778-b33e-c8fbb64d3e0a

[Watch the demo](https://github.com/Mohamed-Ahmed-SWE/Just_Smash_Project/blob/HEAD/docs/demo.mp4)

## Features

- **Menu:** 15 items with a picture, a price and a quantity from 0 to 20
- **Order:** the tax (14%), subtotal and total follow every change
- **Receipt:** shows the items while you choose them, adds the totals, and prints
- **Login:** only a hash of the password is saved, and 5 wrong passwords need a wait
- **Clock:** the time and date, updated every second
- **Window:** move it, minimize it or make it any size. The menu arranges itself

## Screenshots

| Login | A small window |
|---|---|
|  |  |

## How to run

You need [Java 17 or newer](https://adoptium.net/) (the JDK). The first run downloads Maven for you.

On Windows:

```powershell
.\mvnw.cmd package
java -jar target\just-smash.jar
```

On Linux or macOS:

```bash
./mvnw package
java -jar target/just-smash.jar
```
