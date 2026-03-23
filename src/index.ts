import express from "express";

import postgres from "postgres";
import { config } from "./config.js";
import { migrate } from "drizzle-orm/postgres-js/migrator";
import { drizzle } from "drizzle-orm/postgres-js";
import { handleCreateUser, handleGetUser } from "./api/users.js";
import { rateLimiterMiddleware } from "./api/middleware/rateLimiter.js";
import { userWorker } from "./queue/userWorker.js";

const migrationClient = postgres(config.db.url);
await migrate(drizzle(migrationClient), config.db.migrationConfig);

const app = express();
app.use(express.json());


app.use(rateLimiterMiddleware);


app.post("/users", async (req, res, next) => {
    Promise.resolve(handleCreateUser(req, res)).catch(next);
});


app.get("/users/:jobId", async (req, res, next) => {
    Promise.resolve(handleGetUser(req, res)).catch(next);
});

app.listen(config.api.port, () => {
    console.log(`Server is running on port ${config.api.port}`);
});

async function shutdown() {
    console.log("Shutting down...");
    await userWorker.close();
    process.exit(0);
}

process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);