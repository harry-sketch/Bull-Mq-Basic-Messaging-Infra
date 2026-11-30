import "dotenv/config";
import cors from "cors";

import express from "express";
import { emailQueue } from "./queue/email-queue";
import { notificationsQueue } from "./queue/notifications-queue";

const main = () => {
  const app = express();

  app.use(express.json(), cors());

  app.post("/welcome-emails", async (req, res) => {
    const job = await emailQueue.add(
      "welcome-emails",
      {
        to: req.body.to,
        name: req.body.name ?? "Bull-Mq Learning",
        subject: "This is just for learning purpose",
      },
      {
        attempts: 3,
        backoff: {
          type: "exponential",
          delay: 5000,
        },
      },
    );

    res
      .status(200)
      .json({ message: `Emails added in Queue with job:${job?.id}` });
  });

  app.post("/notifications", async (req, res) => {
    const job = await notificationsQueue.add(
      "notifications",
      {
        name: req.body.name,
        description: req.body.description,
      },
      {
        attempts: 3,
        backoff: {
          type: "exponential",
          delay: 3000,
          jitter: 1500,
        },
      },
    );

    res
      .status(200)
      .json({ message: `Nofitcations added in Queue with job:${job?.id}` });
  });

  app.listen(process.env.PORT, () =>
    console.log(`Server is running on PORT: ${process.env.PORT}`),
  );
};

main();
