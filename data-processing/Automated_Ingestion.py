#!/usr/bin/env python3
import os, re, logging, math
import pandas as pd
import psycopg2
from psycopg2.extras import execute_batch
DB_NAME = os.getenv('DB_NAME', 'marine_data')
DB_USER = os.getenv('DB_USER', 'postgres')
DB_PASS = os.getenv('DB_PASS', 'paul123')
DB_HOST = os.getenv('DB_HOST', 'localhost')
DB_PORT = os.getenv('DB_PORT', '5432')
FISH_CSV = os.getenv('FISH_CSV', 'd:/SIH/SIH-2025/data-processing/92824.csv')
OCEAN_CSV = os.getenv('OCEAN_CSV', 'd:/SIH/SIH-2025/data-processing/CO_DMQCGL01_20240101_PR_PF.csv')
logging.basicConfig(level=logging.INFO, format='%(asctime)s %(levelname)s: %(message)s')
log = logging.getLogger('ingest')
def parse_depth(raw):
    if pd.isna(raw):
        return None, None, None
    s = str(raw).strip()
    parts = re.split(r'[_\-\–\s]+|to', s)
    nums = []
    for p in parts:
        try:
            nums.append(float(p))
        except:
            continue
    if len(nums) >= 2:
        return s, nums[0], nums[1]
    if len(nums) == 1:
        return s, nums[0], nums[0]
    return s, None, None
def get_existing_event(cur, event_date, lon, lat, depth_min, depth_max, tol_m=50):
    q = ("SELECT EventID, DepthMin, DepthMax, ST_X(geom) AS lon, ST_Y(geom) AS lat "
         + "FROM ocean.SamplingEvent "
         + "WHERE EventDate = %s "
         + "AND ST_DWithin( geom::geography, ST_SetSRID(ST_MakePoint(%s, %s),4326)::geography, %s )")
    cur.execute(q, (event_date, lon, lat, tol_m))
    rows = cur.fetchall()
    for r in rows:
        eid, dmin, dmax, elon, elat = r
        if depth_min is None or (dmin is None and dmax is None):
            return eid
        if dmin is not None and dmax is not None:
            if not (depth_max < dmin or depth_min > dmax):
                return eid
    return None
def ensure_indexes(cur):
    cur.execute("CREATE UNIQUE INDEX IF NOT EXISTS idx_species_unique ON ocean.Species(ScientificName);")
    cur.execute("CREATE INDEX IF NOT EXISTS idx_samplingevent_geom ON ocean.SamplingEvent USING GIST(geom);")
    log.info('Ensured indexes on Species and SamplingEvent.')
conn = psycopg2.connect(dbname=DB_NAME, user=DB_USER, password=DB_PASS, host=DB_HOST, port=DB_PORT)
cur = conn.cursor()
try:
    ensure_indexes(cur)
    conn.commit()
except Exception as e:
    log.exception('Failed to ensure indexes - continuing: %s', e)
    conn.rollback()
log.info('Loading fish CSV: %s', FISH_CSV)
fish_df = pd.read_csv(FISH_CSV)
meta_cols = ['Record_ID','Year','Month','Day','Decimal_latitude','Decimal_longitude',
             'Country','Study_area','Location','Depth','Replicate','Data provider','Project']
present_meta = [c for c in meta_cols if c in fish_df.columns]
species_columns = [c for c in fish_df.columns if c not in present_meta]
for sp in species_columns:
    try:
        cur.execute("INSERT INTO ocean.Species (ScientificName) VALUES (%s) ON CONFLICT (ScientificName) DO NOTHING", (sp,))
    except Exception:
        conn.rollback()
        cur.execute("INSERT INTO ocean.Species (ScientificName) VALUES (%s) ON CONFLICT (ScientificName) DO NOTHING", (sp,))
conn.commit()
log.info('Found %d events in fish CSV', len(fish_df))
for idx, row in fish_df.iterrows():
    try:
        year = int(row['Year'])
        month = int(row['Month'])
        day = int(row['Day']) if not pd.isna(row['Day']) else 1
        event_date = pd.to_datetime({'year':[year],'month':[month],'day':[day]})[0].date()
    except Exception:
        event_date = None
    lat = row.get('Decimal_latitude', None)
    lon = row.get('Decimal_longitude', None)
    depth_raw, depth_min, depth_max = parse_depth(row.get('Depth', None))
    event_id = None
    if event_date is not None and pd.notna(lat) and pd.notna(lon):
        try:
            event_id = get_existing_event(cur, event_date, float(lon), float(lat), depth_min, depth_max, tol_m=50)
        except Exception:
            event_id = None
    if event_id is None:
        cur.execute("""INSERT INTO ocean.SamplingEvent (EventDate, Country, Latitude, Longitude, geom, DepthRaw, DepthMin, DepthMax) VALUES (%s, %s, %s, %s, ST_SetSRID(ST_MakePoint(%s, %s),4326), %s, %s, %s) RETURNING EventID""", (event_date, row.get('Country'), lat, lon, lon, lat, depth_raw, depth_min, depth_max))
        event_id = cur.fetchone()[0]
    abundance_inserts = []
    for sp in species_columns:
        try:
            abundance = row.get(sp, 0)
            if pd.isna(abundance):
                continue
            if float(abundance) > 0:
                cur.execute('SELECT SpeciesID FROM ocean.Species WHERE ScientificName=%s', (sp,))
                res = cur.fetchone()
                if res:
                    species_id = res[0]
                else:
                    cur.execute('INSERT INTO ocean.Species (ScientificName) VALUES (%s) RETURNING SpeciesID', (sp,))
                    species_id = cur.fetchone()[0]
                abundance_inserts.append((event_id, species_id, int(float(abundance))))
        except Exception as e:
            log.warning('Skipping species %s at row %s due to error: %s', sp, idx, e)
    if abundance_inserts:
        execute_batch(cur, 'INSERT INTO ocean.FishAbundance (EventID, SpeciesID, Abundance) VALUES (%s,%s,%s)', abundance_inserts)
    if idx % 100 == 0:
        conn.commit()
conn.commit()
log.info('Finished fish ingestion.')
log.info('Loading ocean CSV: %s', OCEAN_CSV)
df_ocean = pd.read_csv(OCEAN_CSV)
profile_key = 'DC_REFERENCE' if 'DC_REFERENCE' in df_ocean.columns else None
if profile_key is None:
    profile_key = '_profile_fallback'
    df_ocean[profile_key] = df_ocean['TIME'].astype(str) + '_' + df_ocean['LATITUDE'].astype(str) + '_' + df_ocean['LONGITUDE'].astype(str)
grouped = df_ocean.groupby(profile_key)
log.info('Found %d profiles', len(grouped))
insert_ocean_sql = 'INSERT INTO ocean.OceanographyData (EventID, Temperature, Pressure, Salinity) VALUES (%s,%s,%s,%s)'
for name, group in grouped:
    rep = group.iloc[0]
    event_date = pd.to_datetime(rep['TIME']).to_pydatetime() if 'TIME' in rep and pd.notna(rep['TIME']) else None
    lat = rep.get('LATITUDE', None)
    lon = rep.get('LONGITUDE', None)
    event_id = None
    if event_date is not None and pd.notna(lat) and pd.notna(lon):
        try:
            event_id = get_existing_event(cur, event_date.date(), float(lon), float(lat), None, None, tol_m=50)
        except Exception:
            event_id = None
    if event_id is None:
        cur.execute('INSERT INTO ocean.SamplingEvent (EventDate, Country, Latitude, Longitude, geom) VALUES (%s,%s,%s,%s,ST_SetSRID(ST_MakePoint(%s,%s),4326)) RETURNING EventID', (event_date.date() if event_date is not None else None, 'Unknown', lat, lon, lon, lat))
        event_id = cur.fetchone()[0]
    rows = []
    for _, r in group.iterrows():
        temp = r.get('TEMP', None) or r.get('temperature', None)
        sal = r.get('PSAL', None) or r.get('salinity', None)
        pres = r.get('PRES', None) or r.get('pressure', None)
        try:
            temp = float(temp) if pd.notna(temp) else None
        except: temp = None
        try:
            sal = float(sal) if pd.notna(sal) else None
        except: sal = None
        try:
            pres = float(pres) if pd.notna(pres) else None
        except: pres = None
        rows.append((event_id, temp, pres, sal))
    if rows:
        execute_batch(cur, insert_ocean_sql, rows)
    conn.commit()
log.info('Finished ocean ingestion.')
cur.close()
conn.close()
log.info('All done.')