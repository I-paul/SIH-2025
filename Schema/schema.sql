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
    DepthRaw VARCHAR(20),
    DepthMin FLOAT,
    DepthMax FLOAT,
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
