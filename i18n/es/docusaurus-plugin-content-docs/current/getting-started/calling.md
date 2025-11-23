---
title: Llama a tu contrato
slug: /getting-started/calling-your-contract
hide_title: true
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

![Imagen de título de frontend](/img/title/frontend.svg)

# Llama a tu contrato

Ahora que tu contrato se ha desplegado por completo, ¡podemos empezar a interactuar con él! Flipper solo tiene dos funciones: `flip()` y `get()`. Te mostraremos cómo usar ambas.

Cuando desplegaste tu contrato recibiste la dirección del contrato. Úsala para interactuar con él.
```bash
Contract Address: 0x4172ec94a05289f9ec332867a3b93ae31d18c593
```

Elige tu método preferido para llamar al contrato:

<Tabs>
  <TabItem value="pop" label="Pop" default>
  Pop CLI ofrece una forma sencilla de interactuar con tus contratos desplegados.

  ### Interactivo
  ```bash
  pop call contract
  ```

  ### Manual: leer el estado del contrato (función `get()`)

  ```bash
  pop call contract
    --contract <insert-contract-address>
    --message get
    --suri //Alice
  ```

  ### Manual: modificar el estado del contrato (función `flip()`)

  ```bash
  pop call contract
    --contract <insert-contract-address>
    --message flip
    --execute
    --suri //Alice
  ```

  Para información más detallada sobre la interacción con contratos desde la Pop CLI, consulta la [guía de llamadas de Pop CLI](https://learn.onpop.io/contracts/guides/call-your-contract).
  </TabItem>
  <TabItem value="cargo-contract" label="cargo-contract">
  ### Leer el estado del contrato (función `get()`)

  ```bash
  cargo contract call
    --contract <insert-contract-address>
    --message get
    --suri //Alice
  ```

  ### Modificar el estado del contrato (función `flip()`)

  ```bash
  cargo contract call
    --contract <insert-contract-address>
    --message flip
    --execute
    --suri //Alice
  ```
  </TabItem>
  <TabItem value="contracts-ui" label="Contracts UI">
  Ve a https://ui.use.ink/

  ### Leer el estado del contrato (función `get()`)

  Establecimos el valor inicial del contrato Flipper `value` en `false` al instanciarlo. Verifiquemos que sea así.

  En la sección **Message to Send**, selecciona el mensaje "**get(): bool**" y acepta los valores predeterminados para las demás opciones.

  Presiona **"Read"** y confirma que devuelve el valor `false`:

  ![Una imagen de la llamada RPC de Flipper con false](/img/contracts-ui-4.png)

  ### Modificar el estado del contrato (función `flip()`)

  ¡Hagamos que el valor sea `true` ahora!

  El mensaje alternativo para enviar con la UI es `flip()`. De nuevo, acepta los valores predeterminados para las otras opciones y haz clic en **Call contract**

  ![Una imagen de una transacción de Flipper](/img/contracts-ui-5.png)

  Si la transacción fue exitosa, podremos volver a la función `get()` y ver nuestro almacenamiento actualizado:

  ![Una imagen de la llamada RPC de Flipper con true](/img/contracts-ui-6.png)
  </TabItem>
</Tabs>

## Llamadas RPC vs. Transacciones

Hay dos maneras de llamar a un contrato:

### Simulación (dry-run) vía RPC

Las llamadas de procedimiento remoto, o métodos RPC, permiten que un programa externo – por ejemplo, un navegador o una aplicación de frontend – se comunique con un nodo del Polkadot SDK.
Por ejemplo, puedes usar un método RPC para leer un valor almacenado, enviar una transacción o solicitar información sobre la cadena a la que está conectado un nodo.

Si una interfaz de usuario muestra el valor de un contrato (por ejemplo, el saldo de una cuenta en un contrato ERC-20), normalmente se hace mediante RPC. Concretamente, se ejecuta una simulación sin efectos (`dry-run`) del método del contrato y se devuelve su resultado. El siguiente esquema lo ilustra.

![Ejecución de contrato en dry-run vía RPC](/img/rpc-revive.svg)

Las llamadas RPC no requieren tokens; solo necesitan una conexión a un nodo de la red. Es importante señalar que la ejecución no provocará mutaciones de estado en la blockchain, realmente es solo una simulación.

### Mutación de estado mediante una transacción

El otro método para ejecutar una llamada a un contrato es enviando una transacción en cadena. Esto requiere tokens de la red para pagar el costo de la transacción. La transacción se coloca en un pool y se procesa de forma asíncrona. La implicación importante es que durante el envío de la transacción no hay un resultado disponible, lo cual es distinto a una llamada RPC.

El patrón típico para que un cliente reconozca el resultado de la llamada al contrato es que el contrato emita un evento y que el cliente escuche activamente dicho evento. Normalmente las bibliotecas (como `polkadot-js/api`) proporcionan funciones API para hacer justo eso. Lo importante es que los desarrolladores de contratos deben asegurarse de emitir eventos si quieren que los clientes puedan captarlos.

![Ejecución de contrato mediante transacción](/img/events-revive.svg)
