import { Request, Response } from "express";
import { createUser } from "../db/queries/users.js";
import { userQueue } from "../queue/userQueue.js";


export async function handleCreateUser(req: Request, res: Response): Promise<void> {
    const { name, email } = req.body;
    const job = await userQueue.add("user-creation", { name, email });
    res.status(202).json({ jobId: job.id });
}

export async function handleGetUser(req: Request, res: Response): Promise<void> {
    const { jobId } = req.params;
    const job = await userQueue.getJob(jobId);
    if (!job) {
        res.status(404).json({ error: "Job not found" });
        return;
    }
    const state = await job.getState();

    if (state === "completed") {
        res.status(200).json( { status: state, result: job.returnvalue });
    } else if (state === "failed") {
        res.status(200).json({ status: state, error: job.failedReason });
    } else {
        res.status(202).json({ status: state});
    }
}