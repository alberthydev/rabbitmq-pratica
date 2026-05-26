import amqp from 'amqplib';

const EXCHANGE_NAME = 'amqp_pedidos';
const FILA_COZINHA = 'fila_cozinha';

async function iniciarCozinha() {
    try {
        const conexao = await amqp.connect('amqp://localhost');
        const canal = await conexao.createChannel();

        await canal.assertExchange(EXCHANGE_NAME, 'fanout', { durable: true });
        await canal.assertQueue(FILA_COZINHA, { durable: true });
        await canal.bindQueue(FILA_COZINHA, EXCHANGE_NAME, '');

        console.log(`Cozinha - Aguardando novos pedidos...`);

        canal.consume(FILA_COZINHA, (msg) => {
            if (msg !== null) {
                const pedido = JSON.parse(msg.content.toString());
                console.log(`Cozinha - Preparando Pedido ID: ${pedido.pedido_id} (${pedido.item}) para a Mesa ${pedido.mesa}...`);
                

                setTimeout(() => {
                    console.log(`Cozinha - Pedido ID: ${pedido.pedido_id} PRONTO!`);
                    canal.ack(msg);
                }, 2000);
            }
        });
    } catch (erro) {
        console.error("Erro na Cozinha:", erro);
    }
}

iniciarCozinha();