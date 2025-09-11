import express from "express";
import cors from "cors";
import { pool } from "./DB.js";

const app = express();
const port = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.json({ message: "🌊 Marine Data API is running!", status: "success" });
});

// Example: Get all sampling events
app.get("/events", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM ocean.SamplingEvent");
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database query failed" });
  }
});

// Example: Get fish abundance by species
app.get("/fish/:species", async (req, res) => {
  try {
    const species = req.params.species;
    const query = `
      SELECT e.EventDate, e.Latitude, e.Longitude, f.Abundance
      FROM ocean.FishAbundance f
      JOIN ocean.Species s ON f.SpeciesID = s.SpeciesID
      JOIN ocean.SamplingEvent e ON f.EventID = e.EventID
      WHERE s.ScientificName = $1
      LIMIT 50
    `;
    const result = await pool.query(query, [species]);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Query failed" });
  }
});

app.listen(port, () => {
  console.log(`🚀 API running at http://localhost:${port}`);
});
