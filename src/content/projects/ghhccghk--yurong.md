---
repo: "ghhccghk/YuRong"
name: "YuRong"
description: "A third-party open-source vehicle control implementation for a two/three-wheeler electric vehicle manufacturer, integrated with Zenless Zone Zero (it is the controller side, not the head unit, cloud box, or MCU)."
originalDescription: "某二/三轮电动车厂商联动绝区零的第三方车控开源实现（是控制端，非车机，云盒，MCU）"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/ghhccghk/YuRong"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [100]
topics: ["yadea", "kotlin", "kotlin-android", "kotlin-coroutines", "kotlin-multiplatform", "car-connect", "car-control", "car-controller", "dashboard", "dashboard-application"]
stars: 6
forks: 4
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-10-22T12:26:41Z"
lastCommitAt: "2026-12-28T13:33:30Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 79
undervaluedScore: 57
maintainers: ["ghhccghk"]
openGraphImageUrl: "https://opengraph.githubassets.com/ae45f54e6c86ec2115c98f966eb01e5497f076f25fc73246654fbcc61a5c296d/ghhccghk/YuRong"
---

# YuRong (御戎)

A Yadea vehicle connection, control, diagnostics, and screen-casting app built with Kotlin Multiplatform and Compose Multiplatform.

The project places vehicle protocols, business state, and the main UI in `shared`, and provides Android, Desktop/JVM, iOS, JS, and WasmJS hosts. Vehicle protocols were verified item by item against the decompiled output of the original Yadea SmartMoto APK. Commands not confirmed by smali or packet capture are not sent directly to the vehicle.

> This project is not an official Yadea application. Vehicle control, settings writes, and OTA operations may carry risks. Use them only when the vehicle is stationary and conditions are safe, and verify the command basis and parameter ranges first.
