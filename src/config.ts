import type { MigrationConfig } from "drizzle-orm/migrator";
import dotenv from "dotenv";
dotenv.config();

function envOrThrow(key: string): string {
    const value = process.env[key];
    if (!value) {
        throw new Error(`Environment variable ${key} is not set`);
    }
    return value;
}

const migrationConfig: MigrationConfig = {
    migrationsFolder: "./src/db/migrations",
}

type DbConfig = {
    url: string;
    migrationConfig: MigrationConfig;
}

type RedisConfig = {
    url: string;
}

type Config = {
    db: DbConfig;
    api: ApiConfig;
    redis: RedisConfig;
}

type ApiConfig = {
    port: number;
}


export const config: Config = {
    db: {
        url: envOrThrow("DATABASE_URL"),
        migrationConfig: migrationConfig,
    },
    api: {
        port: parseInt(envOrThrow("PORT")),
    },
    redis: {
        url: envOrThrow("REDIS_URL"),
    },
};
