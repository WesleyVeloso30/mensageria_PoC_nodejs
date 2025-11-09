import amqp from 'amqplib';

const queue = 'fila_exemplo';

async function startConsumer() {
  try {
    const connection = await amqp.connect('amqp://guest:guest@localhost');
    const channel = await connection.createChannel();
    await channel.assertQueue(queue, { durable: false });

    console.log(`👂 Aguardando mensagens na fila "${queue}"...`);

    channel.consume(queue, (msg) => {
      if (msg !== null) {
        const data = JSON.parse(msg.content.toString());
        console.log('📩 Mensagem recebida:', data);

        // Simula um pequeno tempo de processamento
        setTimeout(() => {
          console.log(`✅ Processamento concluído para mensagem ${data.id}\n`);
          channel.ack(msg);
        }, 1500);
      }
    });
  } catch (error) {
    console.error('❌ Erro no Consumer:', error);
  }
}

startConsumer();
