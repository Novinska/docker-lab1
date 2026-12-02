const express = require("express");
const { Pool } = require("pg");

const app = express();
const PORT = 3000;

const pool = new Pool({
  host: process.env.DB_HOST || "db",
  port: 5432,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
});

app.use(express.json());

async function initDB() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS visits (
      id SERIAL PRIMARY KEY,
      visited_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);
}

app.post("/api/visits", async (req, res) => {
  try {
    await pool.query("INSERT INTO visits DEFAULT VALUES");

    const result = await pool.query(
      "SELECT COUNT(*)::int AS count FROM visits",
    );

    res.json({ count: result.rows[0].count });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Database error" });
  }
});

app.get("/api/visits", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT COUNT(*)::int AS count FROM visits",
    );

    res.json({ count: result.rows[0].count });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Database error" });
  }
});

async function start() {
  await initDB();

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`API running on port ${PORT}`);
  });
}

start().catch((error) => {
  console.error(error);
  process.exit(1);
});
