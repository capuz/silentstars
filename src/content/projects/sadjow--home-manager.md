---
repo: "sadjow/home-manager"
name: "home-manager"
description: "My home-manager configuration with nix."
readmeQualityOk: true
url: "https://github.com/sadjow/home-manager"
language: "Nix"
languages: ["Nix", "Python"]
languagePcts: [51, 31]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2025-04-16T18:20:16Z"
lastCommitAt: "2026-11-30T19:33:14Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 79
undervaluedScore: 69
maintainers: ["sadjow"]
openGraphImageUrl: "https://opengraph.githubassets.com/6e29c1a025c78746d7f4789b62528715398f89174202053eb8bb2fe172a33e24/sadjow/home-manager"
---

# Home Manager Configuration

Personal Nix home-manager configuration for macOS (Apple Silicon) that manages user environment, packages, and dotfiles using Nix flakes.

## Features

- 🏠 **Declarative Environment**: Complete user environment managed through Nix
- 📦 **Package Management**: Reproducible package installation across machines
- 🔧 **Development Tools**: Comprehensive development environment setup
- 🚀 **Flake-based**: Modern Nix flakes for better reproducibility
- 🍎 **macOS Optimized**: Specifically configured for Apple Silicon Macs
- 💾 **Binary Caches**: Fast package installation with pre-built binaries
- ⚙️ **Global Direnv**: Universal direnv integration across all terminals and editors

## Quick Start

### Prerequisites

1. **Install Nix** (if not already installed):

   ```bash
   curl --proto '=https' --tlsv1.2 -sSf -L https://install.determinate.systems/nix | sh -s -- install
   ```

2. **Install Home Manager**:

   ```bash
   nix run home-manager/master -- init --switch
   ```

### Installation

1. **Clone this repository**:

   ```bash
   git clone https://github.com/sadjow/home-manager ~/.config/home-manager
   cd ~/.config/home-manager
   ```
