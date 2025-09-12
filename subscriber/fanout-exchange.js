'use strict'

const amqplib = require('amqplib')
const queue = process.env.QUEUE || 'hello'
const exchangeName = process.env.EXCHANGE_NAME || 'fanaout_logs'

console.log({ queue, exchangeName })

function intensiveOperation() {
    let i = 1e9
    while (i--) {}
}

async function subscriber() {
    const connection = await amqplib.connect('amqp://localhost')
    const channel = await connection.createChannel()

    await channel.assertQueue(queue)

    //binding queue to exchange
    await channel.bindQueue(queue, exchangeName)

    channel.consume(queue, (message) => {
        const content = JSON.parse(message.content.toString())

        intensiveOperation()

        console.log(`Received message from "${queue}" queue`)
        console.log('Message content:', content)

        channel.ack(message)
    })
}

subscriber().catch((error) => {
    console.error('Error in publisher:', error)
    process.exit(1)
})
