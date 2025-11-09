import amqp from 'amqplib';

const queue = 'fila_exemplo';

async function startProducer() {
  try {
    const connection = await amqp.connect('amqp://guest:guest@localhost');
    const channel = await connection.createChannel();
    await channel.assertQueue(queue, { durable: false });

    const message = {
      id: Date.now(),
      content: 'Olá do Producer 🚀',
      timestamp: new Date().toISOString(),
    };

    channel.sendToQueue(queue, Buffer.from(JSON.stringify(message)));
    console.log(`✅ Mensagem enviada:`, message);

    await channel.close();
    await connection.close();
  } catch (error) {
    console.error('❌ Erro no Producer:', error);
  }
}

startProducer();
