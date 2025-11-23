---
title: Configuración
slug: /getting-started/setup
hide_title: true
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

![Imagen de título de configuración](/img/title/setup.svg)

## Rust y Cargo

Un requisito previo para compilar contratos inteligentes es instalar una versión estable de Rust y `cargo`.
```
curl https://sh.rustup.rs -sSf | sh
```

## Herramienta CLI

<Tabs>
  <TabItem value="pop" label="Pop" default>
      Usa la [CLI Pop](https://learn.onpop.io/contracts/welcome/install-pop-cli) para el desarrollo de contratos inteligentes ink! con la mejor experiencia de desarrollador.

      Con Homebrew:
      ```bash
      brew install r0gue-io/pop-cli/pop
      ```
      O desde el código fuente:
      ```bash
      cargo install --force --locked pop-cli
      ```

      Luego configura tu entorno:
      ```
      pop install
      ```
  </TabItem>
  <TabItem value="cargo-contract" label="cargo-contract">

      Instala [`cargo-contract`](https://github.com/use-ink/cargo-contract), una herramienta de línea de comandos para configurar y gestionar contratos inteligentes escritos con ink!. Para instalar `cargo-contract`, ejecuta el siguiente comando en tu terminal:

      ```bash
      rustup component add rust-src
      cargo install --force --locked --version 6.0.0-beta.1 cargo-contract
      ```

      Además de Rust, la instalación requiere un compilador C++ compatible con C++17.
      Las versiones modernas de gcc y clang, así como Visual Studio 2019+, deberían funcionar.

      :::tip
      ¿Quieres ejecutar el linter de ink! localmente? Sigue los pasos en la [guía de configuración del linter](../development/linter/overview.md).
      :::

      ## ink-node

      Para usuarios de Pop CLI, Pop gestiona automáticamente el nodo local por ti.

      Para usuarios de cargo-contract, el [ink-node](https://github.com/use-ink/ink-node) es
      una blockchain sencilla basada en Polkadot SDK con funcionalidad de contratos inteligentes. Es una opción cómoda para el desarrollo y las pruebas locales.

      Hay dos formas de instalar el nodo:

      ### (1) Descargar el binario
      Ve a la [página de lanzamientos de ink-node](https://github.com/use-ink/ink-node/releases). En `Assets` de la última versión, descarga el binario adecuado para tu plataforma:
         - **Linux (ARM64)**: `ink-node-linux-arm64.tar.gz`
         - **Linux (x86)**: `ink-node-linux.tar.gz`
         - **macOS**: `ink-node-mac-universal.tar.gz`

      Haz que el binario sea ejecutable:
         ```bash
         chmod +x ./ink-node
         ```

      **Para usuarios de macOS:**
      Cuando intentes ejecutar `ink-node` por primera vez, macOS puede mostrar una advertencia de seguridad.

      Para permitir que el binario se ejecute:
      1. Haz clic en el ícono de **signo de interrogación (?)** en la esquina superior derecha de la advertencia.
      2. Sigue las instrucciones de Apple que aparecen.
      3. Intenta ejecutar `ink-node` nuevamente y haz clic en **"Open Anyway"** cuando se te solicite.

      Para confirmar que `ink-node` funciona correctamente, ejecuta:
      ```bash
      ./ink-node --version
      ```
      Si ves información de versión, ¡la instalación fue exitosa!

      ### (2) Construirlo tú mismo

      Alternativamente, puedes compilar el nodo por tu cuenta.
      ¡Esto puede tomar un tiempo!

      Las instrucciones y requisitos previos de compilación se pueden encontrar
      [aquí](https://github.com/use-ink/ink-node?tab=readme-ov-file#build-locally).
  </TabItem>
</Tabs>

## Soporte para IDE/Editor

Para usuarios de VS Code, recomendamos usar la [extensión ink! analyzer][ink-analyzer-extension] (junto con [rust-analyzer][rust-analyzer]) para la mejor experiencia en el editor.

Para otros IDEs/editores con soporte [LSP (Language Server Protocol)][lsp-server] (por ejemplo [Vim/Neovim, Emacs, Helix, Zed, etc.][lsp-tools]),
[ink! analyzer][ink-analyzer] proporciona [binarios de servidor de lenguaje precompilados para Windows, Linux y macOS][ink-analyzer-releases].

[ink-analyzer]: https://analyze.ink/
[ink-analyzer-extension]: https://marketplace.visualstudio.com/items?itemName=ink-analyzer.ink-analyzer
[ink-analyzer-releases]: https://github.com/ink-analyzer/ink-analyzer/releases
[rust-analyzer]: https://marketplace.visualstudio.com/items?itemName=rust-lang.rust-analyzer
[lsp-server]: https://microsoft.github.io/language-server-protocol/
[lsp-tools]: https://microsoft.github.io/language-server-protocol/implementors/tools/
