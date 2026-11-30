import { Worker } from "bullmq";
import { channels, connection } from "../constants";
import { sleep } from "../helpers";

const notificationWorker = new Worker(
  channels.NOTIFICATIONS_QUEUE,
  async (job) => {
    console.log(`Processing Email Job ---> ${job.id} ${job.name} ${job.data}`);

    await sleep(2000);

    console.log(
      `Notifications Job Completed ---> ${job.id} ${job.name} ${job.data}`,
    );
  },
  {
    connection,
    limiter: {
      max: 5,
      duration: 1000,
    },
  },
);

notificationWorker.on("completed", (job) => {
  console.log(`JOb Completed ---> ${job.id} ${job.data}`);
});

notificationWorker.on("failed", (job, err) => {
  console.log(`Job Failed ----> ${job?.id} ${job?.data} ${err}`);
});

notificationWorker.on("error", ({ message, name }) => {
  console.log(`Error Occured ----> ${name} ${message} `);
});
