---
repo: "Maalfer/Sudo_BruteForce"
name: "Sudo_BruteForce"
description: "Script hecho en bash para realizar un ataque de fuerza bruta a un usuario de un sistema Linux."
readmeQualityOk: true
url: "https://github.com/Maalfer/Sudo_BruteForce"
language: "Go"
languages: ["Go", "Python", "C"]
languagePcts: [32, 28, 23]
stars: 75
forks: 18
openIssues: 1
closedIssues: 0
watchers: 3
contributors: 3
recentReleases: 0
createdAt: "2023-11-22T10:55:54Z"
lastCommitAt: "2026-12-19T09:32:35Z"
status: "thriving"
tags: []
healthScore: 71
undervaluedScore: 19
maintainers: ["Maalfer"]
openGraphImageUrl: "https://opengraph.githubassets.com/22e30eec8fc788bd45d69a77068d2bcedd6dc194f09155b46dfe96515ac4d10b/Maalfer/Sudo_BruteForce"
---

# Sudo_BruteForce
**Script hecho en bash para realizar un ataque de fuerza bruta a un usuario de un sistema Linux**

Se ejecuta de la siguiente forma:

```bash
bash Linux-Su-Force.sh mario /usr/share/wordlists/rockyou.txt
```

Opciones:

| Opción | Descripción |
| --- | --- |
| `-t`, `--timeout SEGUNDOS` | Tiempo máximo por intento (por defecto: `0.5`). Bájalo (p. ej. `-t 0.1`) si quieres más velocidad, súbelo si el sistema va lento y descarta contraseñas válidas. |
| `-j`, `--jobs NUM` | Contraseñas probadas en paralelo (por defecto: `1`, secuencial). `NUM > 1` requiere bash >= 4.3. |
| `-s`, `--skip NUM` | Omitir las primeras `NUM` líneas del diccionario. Útil para reanudar un ataque interrumpido con Ctrl+C desde la última línea probada. |
| `-h`, `--help` | Muestra la ayuda. |

En caso de encontrarse la contraseña dentro del diccionario, se limpiará la pantalla y se mostrará dicha contraseña:

Comprobamos su correcto funcionamiento:

Comprobamos también el correcto funcionamiento de las excepciones, donde en caso de haber un error al proporcionar los parámetros, se imprimen unas instrucciones:
