---
title: Crear un nuevo proyecto
slug: /getting-started/creating-an-ink-project
hide_title: true
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

![Imagen de título corazón](/img/title/heart.svg)

## Crea un nuevo proyecto

<Tabs>
  <TabItem value="pop" label="Pop" default>
  ```bash
  pop new contract flipper -t standard
  ```
  Este comando creará una nueva carpeta de proyecto llamada `flipper` con:

  ```
  flipper
    └─ lib.rs         <-- Código fuente del contrato
    └─ Cargo.toml     <-- Dependencias de Rust y configuración de ink!
    └─ .gitignore
  ```

  Puedes encontrar el código de flipper [aquí](https://github.com/use-ink/ink-examples/blob/main/flipper/lib.rs).

  Para ver otras plantillas:
  ```
  pop new contract
  ```
  </TabItem>
  <TabItem value="cargo-contract" label="cargo-contract">
  ```bash
  cargo contract new flipper
  ```
  Este comando creará una nueva carpeta de proyecto llamada `flipper` con:

  ```
  flipper
    └─ lib.rs         <-- Código fuente del contrato
    └─ Cargo.toml     <-- Dependencias de Rust y configuración de ink!
    └─ .gitignore
  ```

  Puedes encontrar el código de flipper [aquí](https://github.com/use-ink/ink-examples/blob/main/flipper/lib.rs).
  </TabItem>
</Tabs>

Ahora que confirmamos que todo funciona, podemos compilar el contrato en el siguiente paso.
