import amqp from 'amqplib';

const EXCHANGE_NAME = 'amqp_pedidos';
const FILA_PAGAMENTO = 'fila_pagamento';

async function iniciarFinanceiro() {
    try {
        const conexao = await amqp.connect('amqp://localhost');
        const canal = await conexao.createChannel();

        await canal.assertExchange(EXCHANGE_NAME, 'fanout', { durable: true });
        await canal.assertQueue(FILA_PAGAMENTO, { durable: true });
        await canal.bindQueue(FILA_PAGAMENTO, EXCHANGE_NAME, '');

        console.log(`Financeiro - Aguardando faturamento de pedidos...`);

        canal.consume(FILA_PAGAMENTO, (msg) => {
            if (msg !== null) {
                const pedido = JSON.parse(msg.content.toString());
                console.log(`Financeiro - Processando pagamento do Pedido ID: ${pedido.pedido_id}...`);
                
                setTimeout(() => {
                    console.log(`Financeiro - Pagamento do Pedido ID: ${pedido.pedido_id} APROVADO!`);
                    canal.ack(msg);
                }, 1000);
            }
        });
    } catch (erro) {
        console.error("Erro no Financeiro:", erro);
    }
}

iniciarFinanceiro();