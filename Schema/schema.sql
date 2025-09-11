-- 1. Create the database
\c marine_data;

-- 2. Enable PostGIS
CREATE EXTENSION IF NOT EXISTS postgis;

-- 3. Create schema
CREATE SCHEMA IF NOT EXISTS ocean;

-- 4. Core tables

-- Sampling events (anchor table)
CREATE TABLE ocean.SamplingEvent (
    EventID SERIAL PRIMARY KEY,
    EventDate DATE NOT NULL,
    Country VARCHAR(50),
    Depth FLOAT,
    Latitude DOUBLE PRECISION NOT NULL,
    Longitude DOUBLE PRECISION NOT NULL,
    geom GEOMETRY(Point, 4326) -- PostGIS geometry for spatial queries
);

-- Oceanographic observations
CREATE TABLE ocean.OceanographyData (
    OceanographyID SERIAL PRIMARY KEY,
    EventID INT NOT NULL REFERENCES ocean.SamplingEvent(EventID) ON DELETE CASCADE,
    Temperature FLOAT,
    Pressure FLOAT,
    Salinity FLOAT,
    Oxygen FLOAT,
    Chlorophyll FLOAT
);

-- Fish taxonomy reference
CREATE TABLE ocean.Species (
    SpeciesID SERIAL PRIMARY KEY,
    ScientificName VARCHAR(100) UNIQUE NOT NULL,
    CommonName VARCHAR(100),
    AphiaID INT -- link to WoRMS if available
);

-- Fish abundance observations
CREATE TABLE ocean.FishAbundance (
    AbundanceID SERIAL PRIMARY KEY,
    EventID INT NOT NULL REFERENCES ocean.SamplingEvent(EventID) ON DELETE CASCADE,
    SpeciesID INT NOT NULL REFERENCES ocean.Species(SpeciesID) ON DELETE CASCADE,
    Abundance INT
);

-- -- 5. Sample Inserts ----------------------------------

-- -- Insert a sampling event
-- INSERT INTO ocean.SamplingEvent (EventDate, Country, Depth, Latitude, Longitude, geom)
-- VALUES ('2025-09-11', 'India', 10, 9.93, 76.27, ST_SetSRID(ST_MakePoint(76.27, 9.93), 4326));

-- -- Insert a species
-- INSERT INTO ocean.Species (ScientificName, CommonName, AphiaID)
-- VALUES ('Sardinella longiceps', 'Indian Oil Sardine', 211722);

-- -- Insert oceanographic data linked to the event
-- INSERT INTO ocean.OceanographyData (EventID, Temperature, Pressure, Salinity, Oxygen, Chlorophyll)
-- VALUES (1, 28.5, 10.2, 34.7, 5.1, 0.8);

-- -- Insert fish abundance linked to the event
-- INSERT INTO ocean.FishAbundance (EventID, SpeciesID, Abundance)
-- VALUES (1, 1, 350);

-- -- 6. Example Queries ---------------------------------

-- -- Query: Fish abundance with environmental conditions
-- SELECT s.ScientificName, f.Abundance, o.Temperature, o.Salinity
-- FROM ocean.FishAbundance f
-- JOIN ocean.Species s ON f.SpeciesID = s.SpeciesID
-- JOIN ocean.OceanographyData o ON f.EventID = o.EventID;

-- -- Query: Find all observations inside a bounding box (Kerala coast)
-- SELECT EventID, EventDate, Country
-- FROM ocean.SamplingEvent
-- WHERE ST_Within(
--     geom,
--     ST_GeomFromText('POLYGON((75 9, 77 9, 77 11, 75 11, 75 9))', 4326)
-- );

-- -- Query: Average temperature per species observed
-- SELECT s.ScientificName, AVG(o.Temperature) AS AvgTemp
-- FROM ocean.FishAbundance f
-- JOIN ocean.Species s ON f.SpeciesID = s.SpeciesID
-- JOIN ocean.OceanographyData o ON f.EventID = o.EventID
-- GROUP BY s.ScientificName;
