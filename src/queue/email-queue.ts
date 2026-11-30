import { Queue, QueueEvents } from "bullmq";
import { channels, connection } from "../constants";

export const emailQueue = new Queue(channels.EMAIL_QUEUE, { connection });

const emailQueueEvents = new QueueEvents(channels.EMAIL_QUEUE);

emailQueueEvents.on("waiting", ({ jobId }) => {
  console.log(`A jod is waiting with jobId:${jobId}`);
});

emailQueueEvents.on("active", ({ jobId, prev }) => {
  console.log(
    `A job is active with jobId:${jobId} ,previous status was ${prev}`,
  );
});

emailQueueEvents.on("completed", ({ jobId, returnvalue }) => {
  console.log(`A job ${jobId} is completed and returned:${returnvalue}`);
});

emailQueueEvents.on("failed", ({ failedReason, jobId }) => {
  console.log(`A job ${jobId} is failed with reason:${failedReason}`);
});
