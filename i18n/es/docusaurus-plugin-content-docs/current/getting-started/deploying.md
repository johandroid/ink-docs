---
title: Despliega tu contrato
slug: /getting-started/deploy-your-contract
hide_title: true
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import useBaseUrl from '@docusaurus/useBaseUrl';

![Imagen de título cohete](/img/title/rocket.svg)

# Despliega tu contrato

Desplegar un contrato implica subir tu código compilado y crear una instancia de él en una blockchain. En Polkadot, son dos pasos separados: primero subir el código y luego instanciarlo tantas veces como sea necesario.

<Tabs>
  <TabItem value="pop" label="Pop" default>
  Si no se especifica, la CLI Pop lanza automáticamente un nodo local al desplegar un contrato.

  ```bash
  pop build --release
  pop up
  ```

  Para más opciones de despliegue, consulta la [guía de despliegue de Pop CLI](https://learn.onpop.io/contracts/guides/deploy).
  </TabItem>
  <TabItem value="cargo-contract" label="cargo-contract">

  Para desplegar tu contrato localmente, necesitas un nodo blockchain en ejecución que admita contratos inteligentes ink!. La opción recomendada es `ink-node`, una blockchain sencilla de Polkadot configurada con el `pallet-revive` para contratos inteligentes ([más información](../background/polkadot-sdk.md)).

  Después de [instalar `ink-node`](./setup.md#ink-node), puedes iniciar una cadena de desarrollo local ejecutando:

  ```bash
  ink-node
  ```

  **Nota:** `ink-node` usa la bandera `--dev` por defecto. Es posible que debas especificarla cuando ejecutes un binario de cadena diferente.

  <img src={useBaseUrl('/img/ink-node.png')} className="titlePic titleSpace" title="Captura de pantalla de la terminal iniciando un nodo local" />

  Una vez que tu nodo esté en marcha, despliega tu contrato:

  ```bash
  cargo contract build --release
  cargo contract instantiate --suri //Alice --args true
  ```
  </TabItem>
  <TabItem value="contracts-ui" label="Contracts UI">
  Para desplegar tu contrato localmente, necesitas un nodo blockchain en ejecución que admita contratos inteligentes ink!. La opción recomendada es `ink-node`, una blockchain sencilla de Polkadot configurada con el `pallet-revive` para contratos inteligentes ([más información](../background/polkadot-sdk.md)).

  Después de [instalar `ink-node`](./setup.md#ink-node), puedes iniciar una cadena de desarrollo local ejecutando:

  ```bash
  ink-node
  ```

  **Nota:** `ink-node` usa la bandera `--dev` por defecto. Es posible que debas especificarla cuando ejecutes un binario de cadena diferente.

  <img src={useBaseUrl('/img/ink-node.png')} className="titlePic titleSpace" title="Captura de pantalla de la terminal iniciando un nodo local" />

  Puedes interactuar con tu nodo usando Contracts UI. Configúralo para conectarlo al nodo en ejecución local:

  - Haz clic en el selector desplegable en la esquina superior izquierda.
  - Elige "Local Node".

  ![Conectar a nodo local](/img/contracts-ui-local-node.png)

  ### 1. Subir el código del contrato

  Aquí subiremos el código del contrato e instanciaremos una copia del contrato en la blockchain (que suele ser la razón por la que subimos el código en primer lugar):

  - Ve a https://ui.use.ink/
  - Asegúrate de tener seleccionada ink! v6 en la barra lateral
  - Haz clic en el botón **Add New Contract** en la barra lateral.
  - Haz clic en el botón **Upload New Contract Code** en la página Add New Contract.
  - Elige una **Instantiation account** (por ejemplo, ALICE).
  - Dale al contrato un **Nombre** descriptivo (por ejemplo, Flipper Contract).
  - Arrastra el archivo `flipper.contract` que contiene el binario y los metadatos al área de arrastrar y soltar. Verás que la UI analiza los metadatos y habilita el botón que te lleva al siguiente paso.
  - Haz clic en el botón **Next**

  ![Flipper Instantiate Contract 01](/img/contracts-ui-0.png)

  ### 2. Instanciar un contrato en la blockchain

  Los contratos inteligentes existen como una extensión del sistema de cuentas en la blockchain. Así que al crear una instancia de este contrato se creará un nuevo `AccountId` (dirección compatible con ETH) que almacenará cualquier balance gestionado por el contrato inteligente y nos permitirá interactuar con él.

  Ahora aparece una pantalla con la información que representa nuestro contrato inteligente. Vamos a instanciar una copia del contrato:

  - Acepta las opciones predeterminadas para el **Deployment Constructor**.
  - Acepta las opciones predeterminadas de **Max Gas Allowed** de `200000`.
  - Haz clic en `Next`

  ![Flipper Instantiate Contract 02](/img/contracts-ui-1.png)

  La transacción está en cola; revisa los datos y haz clic en **Upload and Instantiate** o vuelve atrás y modifica tus entradas.

  ![Flipper Instantiate Contract 03](/img/contracts-ui-2.png)

  Serás redirigido a una nueva página donde podrás interactuar con la instancia recién creada del contrato.

  ![Flipper Instantiate Success](/img/contracts-ui-3.png)
  </TabItem>
</Tabs>

## Despliegue en Passet Hub Testnet

Para desplegar tu contrato en una red de pruebas activa, puedes usar **Passet Hub**, el Asset Hub de Polkadot que admite contratos inteligentes ink! v6.

**Requisitos previos:**
1. **Obtén tokens PAS**: usa el [Faucet de Passet Hub](https://faucet.polkadot.io/?parachain=1111)
2. **Cuenta de Polkadot**: crea una siguiendo esta [guía](https://support.polkadot.network/support/solutions/articles/65000098878-how-to-create-a-dot-account)

<Tabs>
  <TabItem value="pop" label="Pop" default>
  Despliega tu contrato en Passet Hub usando Pop CLI:

  ```bash
  pop up --url wss://testnet-passet-hub.polkadot.io
  ```

  Pop CLI gestionará automáticamente el despliegue en la testnet. Asegúrate de tener tokens PAS en tu cuenta antes de desplegar.

  Para más opciones de despliegue, consulta la [guía de despliegue de Pop CLI](https://learn.onpop.io/contracts/guides/deploy).
  </TabItem>
  <TabItem value="cargo-contract" label="cargo-contract">
  Conéctate a Passet Hub y despliega tu contrato:

  ```bash
  cargo contract instantiate \
    --suri "YOUR_SEED_PHRASE" \
    --url wss://testnet-passet-hub.polkadot.io \
    --args true
  ```

  Sustituye `YOUR_SEED_PHRASE` por tu frase semilla real y `--args true` por los argumentos de tu constructor.
  </TabItem>
  <TabItem value="contracts-ui" label="Contracts UI">
  Despliega en Passet Hub usando Contracts UI:

  1. Ve a [Contracts UI](https://ui.use.ink/)
  2. Asegúrate de tener seleccionada ink! v6 en la barra lateral
  3. Haz clic en el selector de red y elige **"Passet Hub"** (o "Custom Node" e ingresa `wss://testnet-passet-hub.polkadot.io`)
  4. Sigue los mismos pasos de subida e instanciación descritos en la sección de despliegue local
  5. Asegúrate de tener tokens PAS en la cuenta seleccionada

  También puedes interactuar con tu contrato desplegado usando [Polkadot.js Apps](https://polkadot.js.org/apps/?rpc=wss%3A%2F%2Fpasset-hub-paseo.ibp.network#/explorer).
  </TabItem>
</Tabs>
