---
repo: "DanielKnoop/homee-api-esp32"
name: "homee-api-esp32"
description: "homee-api-esp32 ist eine Library, um ESP32 und ESP8266 Microcontroller über die \"vhih\"-Funktion direkt mit der Smarthome-Zentrale homee zu verbinden."
readmeQualityOk: true
url: "https://github.com/DanielKnoop/homee-api-esp32"
language: "C"
languages: ["C", "C++"]
languagePcts: [46, 43]
stars: 7
forks: 1
openIssues: 0
closedIssues: 2
watchers: 4
contributors: 3
recentReleases: 0
createdAt: "2021-04-26T17:26:49Z"
lastCommitAt: "2026-12-29T13:48:56Z"
lastReleaseAt: "2026-05-25T13:19:20Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 88
undervaluedScore: 52
maintainers: ["DanielKnoop"]
openGraphImageUrl: "https://opengraph.githubassets.com/c522c0f21df9d6a8a2565f262e9d5b9e4dce4323c678f92274458a3f9b4da7a7/DanielKnoop/homee-api-esp32"
---

# homee-api
Dieses Projekt ist eine Möglichkeit, das Smarthome-System homee mit einem ESP32 Controller zu verbinden.
Hierdurch ist es möglich, Sensoren und Aktoren auf Basis eines ESP32 und ESP8266 zu erstellen.

Ein Beispiel ist hier verfügbar: https://github.com/DanielKnoop/homee-co2-sensor

Die API gliedert sich im Kern in drei Teile.
Das API Objekt selbst, Nodes und Attributes.

Zunächst in es notwendig, die homee-Api zu erstellen (den virtualHomee).

```cpp
#include "virtualHomee.hpp"
#include "virtualHomee/homee_defines.h"  // optional: Enums für Profile und Attribut-Typen
#include "virtualHomee/homee_icons.h"    // optional: Konstanten für node::setImage()
virtualHomee vhih;
```

Diesem virtualHomee müssen Nodes hinzugefügt werden (Vorzugsweise im Bereich Setup).

```cpp
node* n1 = new node(10, CANodeProfileTemperatureAndHumiditySensor, "Luftsensor"); // entspricht 3001
vhih.addNode(n1);
```
Der Konstruktor vom Node nimmt dabei folgende Attribute entgegen: NodeId, Profile, Name

Diesem Node müssen noch Attribute zugeordnet werden.
