import { Pool } from "pg";

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "marine_data",
  password: "paul123",
  port: 5432,
});

async function Connection() {
  const res = await pool.query("SELECT NOW()");
  console.log(res.rows);
}

export { pool };
