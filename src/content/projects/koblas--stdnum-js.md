---
repo: "koblas/stdnum-js"
name: "stdnum-js"
description: "A JavaScript library to provide functions to handle, parse and validate standard numbers."
readmeQualityOk: true
url: "https://github.com/koblas/stdnum-js"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
stars: 64
forks: 50
openIssues: 1
closedIssues: 50
watchers: 3
contributors: 40
recentReleases: 0
createdAt: "2020-08-27T14:11:20Z"
lastCommitAt: "2026-12-27T12:44:43Z"
lastReleaseAt: "2023-07-01T09:43:20Z"
status: "thriving"
tags: ["legacy_hero", "fork_magnet"]
healthScore: 97
undervaluedScore: 58
maintainers: ["koblas", "npm-js-release[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/79fb285b18daf43566cd9f5686c379403089172ec957d836ebec60bb344c0e98/koblas/stdnum-js"
---

# Country Standard Numbers

JavaScript (TypeScript) package to validate most all national numbers, with a focus on
VAT, Person and Tax identifiers.

## Quick start

    import { stdnum } from 'stdnum';

    console.log(stdnum.BR.cpf.name); // 'Brazilian National Identifier',
    console.log(stdnum.BR.cpf.localName); // 'Cadastro de Pessoas Físicas',
    console.log(stdnum.BR.cpf.abbreviation); // 'CPF',

    const {
        isValid, // is false
        error, // InvalidLength: The number has an invalid length...
    } = stdnum.BR.cpf.validate('xyzzy');

    const {
        isValid, // true
        compact, // '39053344705'
        isIndividual, // true
        isEntity, // false
    } = stdnum.BR.cpf.validate("390.533.447-05");

All country validators are in the "namespace" of the ISO country code.

## Examples and formats

Each validator also lists example numbers and the shape of its formatted
output, for placeholder text ("e.g. 390.533.447-05") or input masks:

    console.log(stdnum.BR.cpf.examples); // ['39053344705']
    console.log(stdnum.BR.cpf.formats); // ['nnn.nnn.nnn-nn']
    console.log(stdnum.BR.cpf.format(stdnum.BR.cpf.examples[0])); // '390.533.447-05'
