import { db } from "../index.js";
import { users } from "../schema.js";

export async function createUser(name: string, email: string) {
    const user = await db.insert(users).values({ name, email }).returning();
    return user;
}