import express from "express";
import cors from "cors";
import { pool } from "./DB.js";
import ngrok from "ngrok";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors({
  origin: process.env.CORS_ORIGIN || "http://localhost:5173"
}));
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.json({ message: "🌊 Marine Data API is running!", status: "success" });
});

// Example: Get all sampling events
app.get("/events", async (req, res) => {
  try {
    console.log("Fetching sampling events...");
    const result = await pool.query("SELECT * FROM ocean.SamplingEvent LIMIT 100");
    console.log(`Found ${result.rows.length} events`);
    res.json(result.rows);
  } catch (err) {
    console.error("Database error in /events:", err);
    res.status(500).json({ 
      error: "Database query failed", 
      message: err.message,
      details: process.env.NODE_ENV === 'development' ? err.stack : undefined
    });
  }
});

// Enhanced: Get fish abundance by species (supports common or scientific name)
app.get("/fish/:species", async (req, res) => {
  try {
    const species = req.params.species;
    console.log(`Fetching fish data for species: ${species}`);

    if (!species || species.trim() === "") {
      return res.status(400).json({ error: "Species parameter is required" });
    }

    const query = `
      SELECT 
        s.CommonName AS commonname,
        s.ScientificName AS scientificname,
        e.EventDate,
        e.Latitude,
        e.Longitude,
        f.Abundance
      FROM ocean.FishAbundance f
      JOIN ocean.Species s ON f.SpeciesID = s.SpeciesID
      JOIN ocean.SamplingEvent e ON f.EventID = e.EventID
      WHERE s.ScientificName ILIKE $1 OR s.CommonName ILIKE $1
      ORDER BY e.EventDate DESC
      LIMIT 100
    `;
    const result = await pool.query(query, [`%${species}%`]);
    console.log(`Found ${result.rows.length} fish records for ${species}`);
    res.json(result.rows);
  } catch (err) {
    console.error("Database error in /fish/:species:", err);
    res.status(500).json({
      error: "Query failed",
      message: err.message,
      details: process.env.NODE_ENV === "development" ? err.stack : undefined,
    });
  }
});

// Oceanography summary (daily averages for last N days)
app.get("/oceanography/summary", async (req, res) => {
  const days = Number(req.query.days) || 30;
  try {
    const query = `
      SELECT 
        DATE(e.EventDate) AS date,
        ROUND(AVG(o.Temperature)::numeric, 2) AS temperature,
        ROUND(AVG(o.Salinity)::numeric, 2) AS salinity,
        ROUND(AVG(o.Oxygen)::numeric, 2) AS oxygen,
        ROUND(AVG(o.Chlorophyll)::numeric, 2) AS chlorophyll
      FROM ocean.OceanographyData o
      JOIN ocean.SamplingEvent e ON o.EventID = e.EventID
      WHERE e.EventDate >= CURRENT_DATE - ($1::int)
      GROUP BY DATE(e.EventDate)
      ORDER BY DATE(e.EventDate)
    `;
    const { rows } = await pool.query(query, [days]);
    res.json(rows);
  } catch (err) {
    console.error("/oceanography/summary error:", err);
    res.status(500).json({ error: "Failed to fetch oceanography summary", message: err.message });
  }
});

// Summary: Events per day (last N days)
app.get("/summary/events-per-day", async (req, res) => {
  const days = Number(req.query.days) || 30;
  try {
    const query = `
      SELECT DATE(e.EventDate) as date, COUNT(*)::int as count
      FROM ocean.SamplingEvent e
      WHERE e.EventDate >= NOW() - ($1 || ' days')::interval
      GROUP BY DATE(e.EventDate)
      ORDER BY DATE(e.EventDate)
    `;
    const { rows } = await pool.query(query, [String(days)]);
    res.json(rows);
  } catch (err) {
    console.error("/summary/events-per-day error:", err);
    res.status(500).json({ error: "Failed to fetch events per day", message: err.message });
  }
});

// Summary: Top species by abundance over last N days
app.get("/summary/top-species", async (req, res) => {
  const days = Number(req.query.days) || 30;
  const limit = Number(req.query.limit) || 10;
  try {
    const query = `
      SELECT 
        COALESCE(s.CommonName, s.ScientificName) AS label,
        s.ScientificName AS scientificname,
        SUM(f.Abundance)::int AS abundance
      FROM ocean.FishAbundance f
      JOIN ocean.Species s ON f.SpeciesID = s.SpeciesID
      JOIN ocean.SamplingEvent e ON f.EventID = e.EventID
      WHERE e.EventDate >= NOW() - ($1 || ' days')::interval
      GROUP BY s.CommonName, s.ScientificName
      ORDER BY abundance DESC
      LIMIT $2
    `;
    const { rows } = await pool.query(query, [String(days), limit]);
    res.json(rows);
  } catch (err) {
    console.error("/summary/top-species error:", err);
    res.status(500).json({ error: "Failed to fetch top species", message: err.message });
  }
});

// Summary: Recent event locations (lat/lon)
app.get("/summary/recent-locations", async (req, res) => {
  const days = Number(req.query.days) || 30;
  const limit = Number(req.query.limit) || 1000;
  try {
    const query = `
      SELECT e.EventDate, e.Latitude::float8 AS latitude, e.Longitude::float8 AS longitude
      FROM ocean.SamplingEvent e
      WHERE e.EventDate >= NOW() - ($1 || ' days')::interval
      ORDER BY e.EventDate DESC
      LIMIT $2
    `;
    const { rows } = await pool.query(query, [String(days), limit]);
    res.json(rows);
  } catch (err) {
    console.error("/summary/recent-locations error:", err);
    res.status(500).json({ error: "Failed to fetch recent locations", message: err.message });
  }
});

app.listen(port, async () => {
  console.log(`🚀 API running at http://localhost:${port}`);
  
  // Only start ngrok if auth token is provided and not in production
  if (process.env.NGROK_AUTH_TOKEN && process.env.NGROK_AUTH_TOKEN !== "your_ngrok_auth_token_here" && process.env.NODE_ENV !== "production") {
    try {
      // Set auth token if provided
      await ngrok.authtoken(process.env.NGROK_AUTH_TOKEN);
      const url = await ngrok.connect(port);
      console.log(`🌐 Public URL: ${url}`);
      console.log(`📋 Share this URL with others: ${url}`);
    } catch (error) {
      console.log("⚠️  ngrok failed to start:", error.message);
      console.log("🔧 API is still running locally at http://localhost:" + port);
    }
  } else {
    console.log("🔧 ngrok not configured. API running locally only.");
  }
});
