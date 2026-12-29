---
repo: "RoboStar82/robot"
name: "robot"
description: "Robostar82 – robotics club, Nizhny Novgorod, Lyceum No. 82. Project 2026-2027"
originalDescription: "Робостар82 – кружок робототехники, Нижний Новгород, Лицей №82. Проект 2026-2027"
descriptionLang: "ru"
readmeQualityOk: true
url: "https://github.com/RoboStar82/robot"
homepage: "https://robostar82.ru"
language: "C"
languages: ["C"]
languagePcts: [85]
topics: ["robostar82", "ligatechnology"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-08-13T00:04:16Z"
lastCommitAt: "2026-12-29T11:57:17Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 76
undervaluedScore: 39
maintainers: ["RoboStar82"]
openGraphImageUrl: "https://opengraph.githubassets.com/ab962dc6357e503fc66b69b2452ea582cf2ec26b51badaa938e848a96ef924de/RoboStar82/robot"
---

# Робостар82

## Наш путь

- 2024-2025: **Uno** и **Mega 2560** (клон Arduino) – отличные платы, но мы столкнулись с отсутствием многозадачности
- 2025-2026: **ESP32** (S3 + клон Maker) – отличные платы, но мы столкнулись с нехваткой GPIO и недостаточной стабильностью на высоких нагрузках
- 2026-2027: **STM32** (H743 + ESP32) – отличные платы, с которыми работаем прямо сейчас

## Сезон 2026-2027

### Вычислительное ядро: STM32 H743

Микроконтроллер промышленного класса с тактовой частотой до 480 МГц.
Имеет 88 выводов (из них 74 GPIO).
Поддерживает многозадачность и FreeRTOS

### Управление дополнительными моторами и сервоприводами: STM32 F411

Микроконтроллер промышленного класса с тактовой частотой до 100 МГц.
Поддерживает 24 канала ШИМ

### Беспроводная связь: ESP32 S3

Микроконтроллер класса IoT с тактовой частотой до 240 МГц.
Используется для беспроводной загрузки скетчей (прошивки) и для связи с игровым контроллером

### Периферийные устройства

- Игровой контроллер (геймпад)
- Модуль беспроводной связи (868 МГц)
- Инерциальный измерительный блок (IMU)
- Камера (2 МП)
- Экран
- Лидар
- DC-моторы и сервоприводы
