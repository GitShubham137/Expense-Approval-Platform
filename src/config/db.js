// src/config/db.js
import pg from "pg";
import dotenv from "dotenv";

dotenv.config(); // auto-load .env

const { Pool } = pg;

// Create a connection pool
export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 20,                    // reasonable limit
  idleTimeoutMillis: 30000,   // close idle clients after 30s
  connectionTimeoutMillis: 5000 // timeout if connection is slow
});

// Log successful connection
pool.on("connect", () => {
  console.log("🟢 Connected to PostgreSQL");
});

// Handle unexpected errors
pool.on("error", (err) => {
  console.error("🔴 Unexpected PostgreSQL client error:", err);
  process.exit(1);
});

// Safe query helper
export const query = async (text, params = []) => {
  try {
    const result = await pool.query(text, params);
    return result;
  } catch (err) {
    console.error("🔴 SQL Query Error:", err.message);
    console.error("Query:", text);
    throw err;
  }
};
