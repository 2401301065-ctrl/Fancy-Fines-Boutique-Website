import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pg from "pg";

dotenv.config();

const { Pool } = pg;
const app = express();

app.use(cors());
app.use(express.json());

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

app.post("/api/enquiries", async (req, res) => {
  try {
    const { name, phone, service, message } = req.body;

    await pool.query(
      `INSERT INTO enquiries (full_name, phone_number, service_required, message)
       VALUES ($1, $2, $3, $4)`,
      [name, phone, service, message]
    );

    res.json({ success: true });
  } catch (error) {
    console.error("Database error:", error);
    res.status(500).json({ success: false });
  }
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});