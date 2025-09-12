'use strict'

const amqplib = require('amqplib')
const exchangeName = process.env.EXCHANGE_NAME || 'fanaout_logs'
const exchangeType = 'fanout'

console.log({ exchangeName, exchangeType })

const messageAmount = 6
const waitTime = 500

function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms))
}

async function sleepLoop(number, cb) {
    while (number--) {
        await sleep(waitTime)

        cb()
    }
}

async function exitAfterSend() {
    await sleep(messageAmount * waitTime * 1.2)

    process.exit(0)
}

async function publisher() {
    const connection = await amqplib.connect('amqp://localhost')
    const channel = await connection.createChannel()

    await channel.assertExchange(exchangeName, exchangeType)

    sleepLoop(messageAmount, async () => {
        const message = {
            id: Math.random().toString(16).slice(2, 6),
            text: 'Hello World!',
        }
        const sent = await channel.publish(
            exchangeName,
            '', // routing key is ignored for fanout exchanges
            Buffer.from(JSON.stringify(message)),
            {
                // persistent: true,
            },
        )

        sent ? console.log(`Sent message to "${exchangeName}":`, message) : console.log('Message not sent')
    })
}

publisher().catch((error) => {
    console.error('Error in publisher:', error)
    process.exit(1)
})

exitAfterSend()
