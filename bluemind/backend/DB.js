import { Pool } from "pg";
import dotenv from "dotenv";

dotenv.config();

const pool = new Pool({
  user: process.env.DB_USER || "postgres",
  host: process.env.DB_HOST || "localhost",
  database: process.env.DB_NAME || "marine_data",
  password: process.env.DB_PASSWORD || "paul123",
  port: parseInt(process.env.DB_PORT) || 5432,
});

// Test connection on startup
pool.on('connect', () => {
  console.log('✅ Connected to PostgreSQL database');
});

pool.on('error', (err) => {
  console.error('❌ Database connection error:', err);
});

async function testConnection() {
  try {
    const client = await pool.connect();
    const res = await client.query('SELECT NOW()');
    console.log('✅ Database connection test successful:', res.rows[0]);
    client.release();
    return true;
  } catch (err) {
    console.error('❌ Database connection test failed:', err);
    return false;
  }
}

// Test connection when module loads
testConnection();

export { pool, testConnection };
