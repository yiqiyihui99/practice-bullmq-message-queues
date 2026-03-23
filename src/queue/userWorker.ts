import { Worker } from "bullmq";
import { createUser } from "../db/queries/users.js";

export const userWorker = new Worker("user-creation", async (job) => {
    const { name, email } = job.data;
    const user = await createUser(name, email);
    return user;
    }, 
    {
        connection: {
            host: "127.0.0.1",
            port: 6379,
        },
        concurrency: 3,
        limiter: {
            max: 5,
            duration: 10000,
        },
    },
);