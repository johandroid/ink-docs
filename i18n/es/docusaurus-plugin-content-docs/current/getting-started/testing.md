---
title: Prueba tu contrato
slug: /getting-started/testing-your-contract
hide_title: true
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Prueba tu contrato

Si creaste un nuevo proyecto usando una plantilla, al final de `lib.rs` encontrarás casos de prueba sencillos que verifican la funcionalidad del contrato. Podemos probar rápidamente que este código funcione como se espera:

<Tabs>
  <TabItem value="pop" label="Pop" default>
  ```bash
  pop test
  ```
  </TabItem>
  <TabItem value="cargo-contract" label="cargo-contract">
  ```bash
  cargo contract test
  ```
  </TabItem>
</Tabs>

Deberías ver que las pruebas se ejecutan correctamente:

```bash
running 2 tests
test flipper::tests::it_works ... ok
test flipper::tests::default_works ... ok

test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out
```

Obtén más información sobre las [estrategias de prueba para contratos ink!](../development/testing/overview.md).

## Ejecuta pruebas End-to-End (E2E)

Las pruebas E2E compilan y despliegan tu contrato en un nodo en ejecución.

Ejecuta pruebas E2E:

<Tabs>
  <TabItem value="pop" label="Pop" default>
  ```bash
  pop test --e2e
  ```
  </TabItem>
  <TabItem value="cargo-contract" label="cargo-contract">
  Primero, instala el `ink-node` [aquí](/docs/v6/getting-started/setup?tabs=cargo-contract#ink-node).

  Luego ejecuta:
  ```bash
  cargo contract test --features e2e-tests
  ```
  </TabItem>
</Tabs>

Para más detalles y ejemplos (incluidas pruebas contra instantáneas de estado en vivo), consulta la [guía E2E](../development/testing/e2e.md).
