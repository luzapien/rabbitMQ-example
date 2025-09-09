# RabbitMQ Practice with Node.js

This project is a simple practice of using **RabbitMQ** with **Node.js**.  
It includes a **producer** (sender) and a **consumer** (receiver) to demonstrate message queues.

---

## 🚀 Requirements
- [Node.js](https://nodejs.org/) (v16+ recommended)
- [Docker](https://www.docker.com/) (to run RabbitMQ easily)

---

## 🐇 Run RabbitMQ with Docker
```bash
docker run -d --hostname my-rabbit --name rabbitmq \
  -p 5672:5672 -p 15672:15672 rabbitmq:3-management
