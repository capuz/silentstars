---
repo: "Trojankill/Safe-server-lists-for-bypassing-whitelists"
name: "Safe-server-lists-for-bypassing-whitelists"
description: "Filtering unsafe servers out of public subscriptions"
originalDescription: "Фильтрация небезопасных серверов в публичных подписках"
descriptionLang: "ru"
readmeQualityOk: true
url: "https://github.com/Trojankill/Safe-server-lists-for-bypassing-whitelists"
language: "Python"
languages: ["Python"]
languagePcts: [97]
stars: 6
forks: 0
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-05-17T19:23:30Z"
lastCommitAt: "2026-12-16T14:45:39Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 70
undervaluedScore: 40
maintainers: ["github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/a56d3efdd0a662b0b7d977a182b8a59663eda8d312fd58df68ef27942c005c81/Trojankill/Safe-server-lists-for-bypassing-whitelists"
---

# 🛡️ VPN Config Security Filter

---

### 🔬 Разбор и нормализация

- ✅ **URI-парсер вместо regex** — vless / vmess / trojan / hysteria2 / ss / tuic разбираются в структуру
- ✅ **Двойное декодирование** — `&amp;amp;`, `\u0026`, `%5Cu0026`, `¬`
- ✅ **Невидимые символы** — zero-width, BOM, `\n`, control chars вырезаются до проверки
- ✅ **Синонимы параметров** — `allowlnsecure` (с маленькой L), `skip-cert-verify`, `skip_cert_verify`, `insecure`
- ✅ **Схема в нижнем регистре** — `VLESS://` больше не ломает разбор
- ✅ **Флаги небезопасности** — любое значение кроме явного `0/false/no/off` считается включённым
- ✅ **vmess `"tls":"none"`** — больше не проходит как валидный TLS
- ✅ **Дубликаты до лимитов** — один узел с разными именами не выбивает честные конфиги
