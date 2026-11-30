# BullMQ — Basic Messaging Infrastructure

A small learning project to understand background job processing using BullMQ, Redis, Express, and TypeScript.

## Why BullMQ?

Previously, I implemented a basic email queue using Redis Lists (`LPUSH` and `RPOP`).

Although Redis Lists are useful for building simple queues, they don't provide built-in mechanisms for automatic retries, exponential backoff, stalled-job recovery, and job lifecycle management.

To explore these concepts further, I decided to build a basic messaging infrastructure using BullMQ.

## Tech Stack

- TypeScript
- Bun
- Express.js
- Redis
- BullMQ

## Features Implemented

- Producer and worker architecture
- Background job processing
- Welcome email queue
- Automatic retry configuration
- Exponential backoff
- Maximum 3 attempts per job
- Rate limiting (5 jobs per second)
- Job lifecycle events
  - Waiting
  - Active
  - Completed
  - Failed

Currently, email processing is simulated using a two-second delay.

## Architecture

```text
Client
   |
   v
Express API (Producer)
   |
   v
BullMQ Queue (Redis)
   |
   v
BullMQ Worker
   |
   v
Process Email Job
```

## Project Structure

```text
src/
├── constants.ts
├── helpers.ts
├── index.ts
├── queue.ts
├── redis.ts
└── worker.ts
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/harry-sketch/Bull-Mq-Basic-Messaging-Infra.git

cd Bull-Mq-Basic-Messaging-Infra
```

### 2. Install dependencies

```bash
bun install
```

### 3. Start Redis

Make sure Redis is running locally on port 6379.

Using Docker:

```bash
docker run --name bullmq-redis -p 6379:6379 -d redis
```

### 4. Environment Variables

Create a `.env` file.

```env
PORT=3000
```

### 5. Start the API Server

```bash
bun run src/index.ts
```

### 6. Start the Worker

Open a separate terminal.

```bash
bun run src/worker.ts
```

## API Endpoint

### Add a Welcome Email Job

```http
POST /welcome-emails
```

Request Body:

```json
{
  "to": "user@example.com",
  "name": "Test User"
}
```

The API adds the email job to the BullMQ queue, which is then picked up by the worker for background processing.

## Retry Configuration

```typescript
{
  attempts: 3,
  backoff: {
    type: "exponential",
    delay: 5000,
  },
}
```

The job can be attempted up to three times, including the initial attempt, with exponentially increasing delays between retries.

## Rate Limiting

```typescript
limiter: {
  duration: 1000,
  max: 5,
}
```

This limits job processing to a maximum of five jobs per second.

## Future Improvements

- Multiple workers
- Worker concurrency
- Exponential backoff with jitter
- Stalled-job recovery testing
- Job prioritization
- Delayed jobs
- Idempotent job processing
- Real email provider integration
- Graceful worker shutdown

## Previous Redis Implementation

Before exploring BullMQ, I implemented a basic email queue using Redis Lists.

[Email Queue with Redis Lists](https://github.com/harry-sketch/Foundation-of-Redis/tree/main/email-queue-with-redis-lists)

## Resources

- [BullMQ Documentation](https://docs.bullmq.io/)
- [Redis Documentation](https://redis.io/docs/)
- [Foundation of Redis](https://github.com/harry-sketch/Foundation-of-Redis)

## Note

This repository is part of my learning journey to understand distributed job queues, background processing, and messaging infrastructure.

I'll continue adding more practical implementations as I explore BullMQ further.

Still exploring. Still building. Still learning.
