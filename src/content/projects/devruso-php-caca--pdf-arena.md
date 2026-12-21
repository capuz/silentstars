---
repo: "devruso-php-caca/pdf-arena"
name: "pdf-arena"
description: "aquí hemos venido a medirnos los lectores, a llorar a la llorería"
readmeQualityOk: true
url: "https://github.com/devruso-php-caca/pdf-arena"
homepage: "https://pdf-arena.com/"
language: "C"
languages: ["C"]
languagePcts: [80]
topics: ["pdf", "pdf-reader", "pdf-viewer"]
stars: 11
forks: 21
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 19
recentReleases: 0
createdAt: "2026-12-15T13:40:56Z"
lastCommitAt: "2026-12-21T14:19:24Z"
status: "newborn"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 99
undervaluedScore: 68
maintainers: ["devruso-php-caca", "vgb95", "caviri"]
openGraphImageUrl: "https://opengraph.githubassets.com/9482682310c2f3fdcc0e46befafed8749d49caf2ced7fbca56224207592c3255/devruso-php-caca/pdf-arena"
---

# PDF arena

Vamos a dejar dos cosas claras. Aquí se viene llorado de casa. Y estamos aquí para medirnos los lectores.
Cualquier otro drama que tengas, ego herido y demás pataletas del kindergarten te los llevas a tuiter, que ahí, si
quieres, nos embadurnamos los dos en aceite, nos tiramos al barro y ganamos views y elonbucks.

## No se lo que es, pero ¿donde puedo verlo?

Aquí: [https://pdf-arena.com/](https://pdf-arena.com/)

## Lo he visto, pero ¿qué es esto?

Esto es el arena bench que vamos a usar para comparar los mejores lectores de PDF del mundo. Se aceptan PRs para añadir
contrincantes. Si mandas uno, tu código entra bajo la [licencia MIT](https://github.com/devruso-php-caca/pdf-arena/blob/HEAD/LICENSE) del repo.

El bench es un `generar.py` que escupe unos cuantos PDFs (ver más abajo para detalles). Tu lector los tiene que poder
abrir, hacer zoom y saltar por las páginas. Medimos:

* tiempo que tarda en abrir
* tiempo que tarda en saltar a una página aleatoria
* CPU y RAM que usa
* y que no se caiga con un PDF malintencionado (ver [Estabilidad](#estabilidad))

Correr mucho está muy bien, pero el que se cae en la primera curva no gana la carrera.
