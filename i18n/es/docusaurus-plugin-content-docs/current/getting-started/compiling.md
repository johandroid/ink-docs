---
title: Compila tu contrato
slug: /getting-started/building-your-contract
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

![Imagen de título de Cargo Contract](/img/title/cargo-contract.svg)

# Compila tu contrato

Ejecuta el siguiente comando en tu directorio `flipper` para compilar tu contrato inteligente:

<Tabs>
  <TabItem value="pop" label="Pop" default>
  ```bash
  pop build
  ```
  </TabItem>
  <TabItem value="cargo-contract" label="cargo-contract">
  ```bash
  cargo contract build
  ```
  </TabItem>
</Tabs>

Este comando construirá lo siguiente para tu contrato: un binario (`.polkavm`), un archivo de metadatos (`.json`) y un archivo `.contract` que agrupa ambos.

Si todo sale bien, deberías ver una carpeta `target` que contiene estos archivos:

```
target
  └─ ink
    └─ flipper.polkavm     <-- Binario sin procesar del contrato
    └─ flipper.json        <-- Metadatos del contrato
    └─ flipper.contract    <-- Archivo JSON que combina binario + metadatos
```

Obtén más información sobre los [metadatos](../reference/metadata/overview.md) y el [formato de metadatos de ink!](../reference/metadata/ink-format.md) para conocer los detalles de la estructura de estos archivos.

## Compilación Debug vs. Release

Por defecto, los contratos se compilan en modo debug, que incluye información de depuración y aumenta el tamaño del contrato. Para despliegues en producción, siempre debes compilar con la bandera `--release`:

<Tabs>
  <TabItem value="pop" label="Pop" default>
  ```bash
  pop build --release
  ```
  </TabItem>
  <TabItem value="cargo-contract" label="cargo-contract">
  ```bash
  cargo contract build --release
  ```
  </TabItem>
</Tabs>

Esto asegurará que nada innecesario se compile en el binario, haciendo que tu contrato sea más rápido y económico de desplegar y ejecutar.
