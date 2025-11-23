---
title: Plantilla de contrato
hide_title: true
slug: /basics/contract-template
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

![Imagen de título macro](/img/title/macro.svg)

# Plantilla de contrato

En esta página revisaremos los elementos de un contrato básico.

## Crear una plantilla

Cambia a tu directorio de trabajo y ejecuta:

<Tabs>
  <TabItem value="cargo-contract" label="cargo-contract" default>
  ```bash
  cargo contract new foobar
  ```
  </TabItem>
  <TabItem value="pop" label="Pop">
  ```bash
  pop new foobar
  ```
  </TabItem>
</Tabs>

Esto creará una nueva carpeta de proyecto llamada `foobar`.

```bash
cd foobar/
```

En el archivo `lib.rs` encontrarás código inicial ya estructurado que puedes usar como punto de partida.

Comprueba rápidamente que compila y que las pruebas triviales pasan con:

<Tabs>
  <TabItem value="cargo-contract" label="cargo-contract" default>
  ```bash
  cargo contract test
  ```
  </TabItem>
  <TabItem value="pop" label="Pop">
  ```bash
  pop test
  ```
  </TabItem>
</Tabs>

También verifica que puedes compilar el contrato ejecutando:

<Tabs>
  <TabItem value="cargo-contract" label="cargo-contract" default>
  ```bash
  cargo contract build
  ```
  </TabItem>
  <TabItem value="pop" label="Pop">
  ```bash
  pop build
  ```
  </TabItem>
</Tabs>

`cargo contract test` compila el contrato para `std`, mientras que `cargo contract build` lo hace para un despliegue en cadena (`no_std` con un objetivo RISC-V).

Si todo se ve bien, ¡estamos listos para empezar a programar!

## Contenido de la plantilla

La plantilla contiene código de referencia que sirve como punto de partida para escribir un contrato ink!. A continuación, echaremos un vistazo a lo que incluyen los archivos. Los archivos que obtienes localmente se verán de forma similar; aquí añadimos comentarios explicativos.

### `Cargo.toml`

```toml
[package]
name = "foobar"
version = "0.1.0"
authors = ["[your_name] <[your_email]>"]
edition = "2021"

[dependencies]
# El crate `ink` contiene la eDSL de ink! y reexporta
# varios crates específicos de ink!. Por ejemplo,
# `ink::env` es el crate `ink_env` que contiene funciones
# para interactuar con el entorno de un contrato (consultar información
# sobre un llamador, el número de bloque actual, etc.).
ink = { version = "6.0.0-beta.1", default-features = false }

[dev-dependencies]
# Esta dependencia de desarrollo es para el marco de pruebas End-to-End.
ink_e2e = { version = "6.0.0-beta.1", default-features = false }

[lib]
name = "foobar"
path = "lib.rs"

[features]
default = ["std"]
std = [
    "ink/std",
]
ink-as-dependency = []

# Esta feature es solo una convención para que las pruebas end-to-end
# solo se ejecuten si `cargo contract test` se invoca explícitamente con
# `--features e2e-tests`.
e2e-tests = []
```
