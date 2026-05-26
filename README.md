# Mensageria com RabbitMQ

Este projeto simula o sistema de um restaurante movimentado utilizando uma arquitetura baseada em eventos com **RabbitMQ** e **Node.js**. O objetivo é demonstrar o conceito de **desacoplamento** e **escalabilidade**, garantindo que o aplicativo do cliente seja instantâneo, enquanto a cozinha e o financeiro processam as demandas em segundo plano.

## Arquitetura do Sistema

O sistema utiliza o padrão **Publish/Subscribe (Fanout)**:
* **Produtor (`cliente_app.js`):** Envia os pedidos para um *Exchange* do tipo `fanout`.
* **Fila 1 (`fila_cozinha`):** Consumida pelo `cozinha_worker.js` para simular o preparo dos pratos.
* **Fila 2 (`fila_pagamento`):** Consumida pelo `financeiro_worker.js` para simular a cobrança.

---

## Como Executar o Projeto

### 1. Pré-requisitos
* Node.js instalado.
* Docker instalado.

### 2. Subir o RabbitMQ
Execute o comando abaixo para rodar o RabbitMQ via Docker com o painel de gerenciamento web ativado:
```bash
docker run -d --name restaurante-rabbitmq -p 5672:5672 -p 15672:15672 rabbitmq:3-management

```

### 3. Instalar Dependências

Na raiz do projeto, instale a biblioteca do RabbitMQ:

```bash
npm install

```

---

## Realizando o Teste de Desacoplamento

Siga estes passos para validar o funcionamento assíncrono e a resiliência do sistema:

1. **Registrar as filas:** Inicie os consumidores uma primeira vez para que o RabbitMQ conheça as filas e, em seguida, feche-os com `Ctrl + C`:

```bash
   node cozinha_worker.js
   node financeiro_worker.js
```

2. **Simular queda do sistema (Desacoplamento):** Garanta que nenhum worker (cozinha ou financeiro) esteja rodando.
3. **Enviar Pedidos:** Rode o app do cliente para enviar 5 pedidos simultâneos:

```bash
   node cliente_app.js
```

4. **Monitorar na Interface Web:**
* Acesse `http://localhost:15672` (Usuário/Senha: `guest`/`guest`).
* Vá na aba **Queues** e veja as 5 mensagens acumuladas e seguras nas filas `fila_cozinha` e `fila_pagamento`.


5. **Processamento em Sequência:** Ligue os consumidores novamente e veja-os processar todas as mensagens acumuladas em ordem:

```bash
   node cozinha_worker.js
```
