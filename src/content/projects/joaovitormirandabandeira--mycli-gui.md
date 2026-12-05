---
repo: "JoaoVitorMirandaBandeira/mycli-gui"
name: "mycli-gui"
description: "Interface gráfica leve para MySQL e atalho 'my' sobre o mycli: autocomplete, destaque de sintaxe, visão vertical."
readmeQualityOk: true
url: "https://github.com/JoaoVitorMirandaBandeira/mycli-gui"
language: "Rust"
languages: ["Rust", "HTML"]
languagePcts: [46, 42]
stars: 5
forks: 2
openIssues: 36
closedIssues: 18
watchers: 1
contributors: 5
recentReleases: 10
createdAt: "2026-11-26T23:39:03Z"
lastCommitAt: "2026-12-05T12:17:38Z"
lastReleaseAt: "2026-11-28T00:29:15Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 86
undervaluedScore: 58
maintainers: ["JoaoVitorMirandaBandeira"]
openGraphImageUrl: "https://opengraph.githubassets.com/7709b2f5b8a6813a3f0bf2e0c94b5383ca2890424ae3b29ef61a118985d7a4eb/JoaoVitorMirandaBandeira/mycli-gui"
---

# my — MySQL leve

Um comando só, `my`, para consultar seus bancos MySQL sem abrir um DBeaver pesado:

- **`my`** abre uma janela gráfica leve (editor SQL com cores e autocomplete, resultado em tabela).
- **`my nome`** abre o mycli no terminal, já conectado.

## Instalar (Ubuntu/Debian)

```bash
git clone https://github.com/JoaoVitorMirandaBandeira/mycli-gui.git
cd mycli-gui
./install.sh
```

O `install.sh` instala o que faltar (`mycli`, `python3-pymysql`; pede sua senha de administrador), copia os arquivos para `~/.local` e cria o atalho **"my — MySQL"** no menu de aplicativos.

## Usar

**1. Abra a janela:**

```bash
my
```

**2. Adicione sua conexão** (só na primeira vez): clique em **＋** ao lado da lista de conexões, preencha nome, host, porta, usuário e senha, clique em **Testar** e depois em **Salvar**. Para mudar ou apagar uma conexão use o **✎**.
