import { Queue, QueueEvents } from "bullmq";
import { channels, connection } from "../constants";

export const notificationsQueue = new Queue(channels.NOTIFICATIONS_QUEUE, {
  connection,
});

const notificationsQueueEvents = new QueueEvents(channels.NOTIFICATIONS_QUEUE);

notificationsQueueEvents.on("waiting", ({ jobId }) => {
  console.log(`A jod is waiting with jobId:${jobId}`);
});

notificationsQueueEvents.on("active", ({ jobId, prev }) => {
  console.log(
    `A job is active with jobId:${jobId} ,previous status was ${prev}`,
  );
});

notificationsQueueEvents.on("completed", ({ jobId, returnvalue }) => {
  console.log(`A job ${jobId} is completed and returned:${returnvalue}`);
});

notificationsQueueEvents.on("failed", ({ failedReason, jobId }) => {
  console.log(`A job ${jobId} is failed with reason:${failedReason}`);
});
