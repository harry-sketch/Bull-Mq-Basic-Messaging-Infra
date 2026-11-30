import { Worker } from "bullmq";
import { channels, connection } from "../constants";
import { sleep } from "../helpers";

const emailWorker = new Worker(
  channels.EMAIL_QUEUE,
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

emailWorker.on("completed", (job) => {
  console.log(`JOb Completed ---> ${job.id} ${job.data}`);
});

emailWorker.on("failed", (job, err) => {
  console.log(`Job Failed ----> ${job?.id} ${job?.data} ${err}`);
});
