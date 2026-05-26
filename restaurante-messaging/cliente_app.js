import amqp from 'amqplib';

const EXCHANGE_NAME = 'amqp_pedidos';

async function enviarPedido() {
    try {
        const conexao = await amqp.connect('amqp://localhost');
        const canal = await conexao.createChannel();

        await canal.assertExchange(EXCHANGE_NAME, 'fanout', { durable: true });

        for (let i = 1; i <= 5; i++) {
            const pedido = {
                pedido_id: 100 + i,
                item: i % 2 === 0 ? "Pizza Margherita" : "Hambúrguer Duplo",
                mesa: Math.floor(Math.random() * 10) + 1
            };

            const mensagem = JSON.stringify(pedido);
            
            canal.publish(EXCHANGE_NAME, '', Buffer.from(mensagem));
            console.log(`Cliente - Pedido enviado: ${mensagem}`);
        }

        await canal.close();
        await conexao.close();
    } catch (erro) {
        console.error("Erro no Produtor:", erro);
    }
}

enviarPedido();