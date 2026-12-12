---
repo: "SawaMEN/3x-ui"
name: "3x-ui"
description: "Supporting multi-protocol multi-user(Vmess, Vless, Trojan, ShadowSocks, Wireguard, Hysteria, Tunnel, Mixed, HTTP, Tun, Telemt, AmneziaWG, vk-turn-proxy)"
readmeQualityOk: true
url: "https://github.com/SawaMEN/3x-ui"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [63, 31]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 8
createdAt: "2026-09-21T17:08:30Z"
lastCommitAt: "2026-12-12T21:28:48Z"
lastReleaseAt: "2026-09-21T17:16:14Z"
status: "thriving"
tags: ["hidden_gem", "funded", "release_machine"]
healthScore: 90
undervaluedScore: 59
maintainers: ["SawaMEN", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/0b42579a480238071de809672dd30bf17b039420e534ca548a8ffbee1a48b02e/SawaMEN/3x-ui"
fundingLinks: ["GITHUB:https://github.com/MHSanaei", "BUY_ME_A_COFFEE:https://buymeacoffee.com/mhsanaei", "CUSTOM:https://donate.sanaei.dev/"]
---

# 3X-UI

Панель управления VPN-подключениями, клиентами, подписками, маршрутизацией и статистикой.

## Установка на Linux

Поддерживаются **amd64** и **arm64** (Ubuntu, Debian и другие Linux с systemd; Alpine с OpenRC). Для установки нужны права **root**, `bash`, `curl` и доступ к GitHub.

### 1. Автоматический выбор версии

```bash
bash <(curl -fsSL https://raw.githubusercontent.com/SawaMEN/3x-ui/main/install.sh)
```

Установщик выбирает последний совместимый стабильный релиз, но **может автоматически перейти на DEV**, если Stable пока не поддерживает новую миграцию ядра.

### 2. Версия для разработки (DEV)

Установка последней опубликованной предварительной сборки `dev-latest`:

```bash
bash <(curl -fsSL https://raw.githubusercontent.com/SawaMEN/3x-ui/main/install.sh) dev-latest
```

### 3. Определённая стабильная версия (Stable)

Укажите тег нужного релиза из [GitHub Releases](https://github.com/SawaMEN/3x-ui/releases). Например, `v3.9.8`:

```bash
bash <(curl -fsSL https://raw.githubusercontent.com/SawaMEN/3x-ui/main/install.sh) v3.9.8
```

Старые стабильные версии могут быть несовместимы с новым ядром.
