import dotenv from 'dotenv';

function requireEnv(name: string): string {
    const value = process.env[name];
    if (!value) {
        throw new Error(`Missing required environment variable: ${name}`);
    }
    return value;
}

export const env = {
    port: Number(requireEnv('PORT')),
    db: {
        host: requireEnv('DB_HOST'),
        port: Number(requireEnv('DB_PORT')),
        name: requireEnv('DB_NAME'),
        user: requireEnv('DB_USER'),
        password: requireEnv('DB_PASSWORD'),
    },
} as const;