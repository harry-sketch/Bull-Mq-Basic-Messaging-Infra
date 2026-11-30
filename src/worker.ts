import { Worker } from "bullmq";
import { connection, EMAIL_QUEUE } from "./constants";
import { sleep } from "./helpers";

const worker = new Worker(
  EMAIL_QUEUE,
  async (job) => {
    console.log(`Processing Email Job ---> ${job.id} ${job.name} ${job.data}`);

    await sleep(2000);

    console.log(`Email Job Complted ---> ${job.id} ${job.name} ${job.data}`);
  },
  {
    connection: connection,
    limiter: {
      duration: 1000,
      max: 5,
    },
  },
);

worker.on("completed", (job) => {
  console.log(`JOb Completed ---> ${job.id} ${job.data}`);
});

worker.on("failed", (job, err) => {
  console.log(`Job Failed ----> ${job?.id} ${job?.data} ${err}`);
});
