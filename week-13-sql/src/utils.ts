import { Client } from 'pg';
import "dotenv/config"

export async function getClient() {
    const client = new Client(process.env.POSTGRES_DB_URL);
    await client.connect();
    return client;
}
