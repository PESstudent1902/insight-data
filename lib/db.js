'use strict';
/**
 * In-memory SQLite (asm.js) — MR404 evidence database.
 * All evidence seeded from actual leaked Meridian Air operational files.
 */

let _dbPromise = null;

function getDb() {
  if (_dbPromise) return _dbPromise;
  _dbPromise = (async () => {
    const initSqlJs = require('sql.js/dist/sql-asm.js');
    const SQL = await initSqlJs();
    const db  = new SQL.Database();

    db.run(`
      CREATE TABLE IF NOT EXISTS flight_telemetry (
        Ping_ID INTEGER PRIMARY KEY, Date_UTC TEXT, Time_UTC TEXT,
        LAT_DEG REAL, LON_DEG REAL,
        Altitude_ft INTEGER, Speed_knots INTEGER, BRG_DEG INTEGER,
        Transponder_Status TEXT
      );
      CREATE TABLE IF NOT EXISTS passenger_manifest (
        Passenger_ID TEXT PRIMARY KEY, Full_Name TEXT, Passport_No TEXT,
        Nationality TEXT, Seat TEXT, Ticket_Class TEXT, Booking_Date TEXT,
        Booking_IP TEXT, Emergency_Contact TEXT, Notes TEXT
      );
      CREATE TABLE IF NOT EXISTS passport_database (
        Passport_No TEXT PRIMARY KEY, Registered_Name TEXT, Nationality TEXT,
        DOB TEXT, Status TEXT, Flags TEXT
      );
      CREATE TABLE IF NOT EXISTS fuel_logs (
        Record_ID TEXT PRIMARY KEY, Flight_No TEXT, Date TEXT,
        Fuel_Loaded_kg INTEGER, Fuel_Type TEXT, Supplier TEXT,
        Supplier_Invoice TEXT, Expected_Burn_kg INTEGER,
        Variance_kg INTEGER, Notes TEXT
      );
      CREATE TABLE IF NOT EXISTS atc_logs (
        Log_ID TEXT PRIMARY KEY, Date_UTC TEXT, Time_UTC TEXT,
        ATC_Tower TEXT, Callsign TEXT, Frequency_MHz TEXT,
        Direction TEXT, Transcript TEXT, Anomaly_Flag TEXT
      );
      CREATE TABLE IF NOT EXISTS insurance_claims (
        Claim_ID TEXT PRIMARY KEY, Claimant TEXT, Policy_Type TEXT,
        Policy_No TEXT, Insured_Value_USD INTEGER, Filed_Date TEXT,
        Policy_Start_Date TEXT, Status TEXT, Notes TEXT
      );
      CREATE TABLE IF NOT EXISTS cargo_manifest (
        Item_ID TEXT PRIMARY KEY, Description TEXT,
        Declared_Weight_kg TEXT, Actual_Weight_kg TEXT,
        Shipper TEXT, Consignee TEXT, AWB_No TEXT,
        Loaded_At TEXT, Notes TEXT
      );
      CREATE TABLE IF NOT EXISTS cargo_cctv (
        Log_ID TEXT PRIMARY KEY, Timestamp TEXT, Camera_Zone TEXT,
        Personnel_ID TEXT, Event_Description TEXT
      );
      CREATE TABLE IF NOT EXISTS entity_reference (
        Entity_Code TEXT PRIMARY KEY, Registered_Name TEXT,
        Jurisdiction TEXT, Incorporation_Date TEXT,
        Entity_Type TEXT, Notes TEXT
      );
      CREATE TABLE IF NOT EXISTS medical_examiner (
        Record_ID TEXT PRIMARY KEY, Case_Ref TEXT,
        Found_Date TEXT, Found_Location TEXT,
        Victim_Description TEXT, Identity_Status TEXT,
        Personal_Effects TEXT, Estimated_TOD TEXT,
        Cause_Of_Death TEXT, Substance_Detected TEXT,
        Serum_Concentration TEXT, Delivery_Method TEXT,
        Examiner_Notes TEXT
      );
      CREATE TABLE IF NOT EXISTS cabin_service_log (
        Log_ID TEXT PRIMARY KEY, Time_UTC TEXT,
        Seat TEXT, Passenger_Name TEXT,
        Service_Type TEXT, Item_Description TEXT,
        Served_By TEXT, Notes TEXT
      );
    `);

    seedAll(db);
    console.log('MR404 evidence database ready');
    return db;
  })();
  return _dbPromise;
}

async function query(sql) {
  const db   = await getDb();
  const stmt = db.prepare(sql);
  const rows = [];
  while (stmt.step()) rows.push(stmt.getAsObject());
  stmt.free();
  return rows;
}

module.exports = { getDb, query };

function seedAll(db) {

  // ── FLIGHT TELEMETRY ───────────────────────────────────────
  const tel = [
    [1, '2024-03-15','23:00:00', 3.1390,101.6869,  4000, 50,165,'ACTIVE'],
    [2, '2024-03-15','23:01:00', 3.1190,101.6969,  8000,100,165,'ACTIVE'],
    [3, '2024-03-15','23:02:00', 3.0790,101.7169, 12000,150,165,'ACTIVE'],
    [4, '2024-03-15','23:03:00', 3.0190,101.7469, 17000,190,165,'ACTIVE'],
    [5, '2024-03-15','23:04:00', 2.9390,101.7869, 22000,230,165,'ACTIVE'],
    [6, '2024-03-15','23:05:00', 2.8390,101.8369, 27000,270,165,'ACTIVE'],
    [7, '2024-03-15','23:06:00', 2.7190,101.8969, 32000,310,165,'ACTIVE'],
    [8, '2024-03-15','23:07:00', 2.5790,101.9669, 35000,350,165,'ACTIVE'],
    [9, '2024-03-15','23:08:00', 2.5390,101.9969, 35000,480,165,'ACTIVE'],
    [10,'2024-03-15','23:09:00', 2.4990,102.0269, 35000,480,165,'ACTIVE'],
    [11,'2024-03-15','23:10:00', 2.4590,102.0569, 35000,480,165,'ACTIVE'],
    [12,'2024-03-15','23:11:00', 2.4190,102.0869, 35000,480,165,'ACTIVE'],
    [13,'2024-03-15','23:12:00', 2.3790,102.1169, 35000,480,165,'ACTIVE'],
    [14,'2024-03-15','23:13:00', 2.3390,102.1469, 35000,480,165,'ACTIVE'],
    [15,'2024-03-15','23:14:00', 2.2990,102.1769, 35000,480,165,'ACTIVE'],
    [16,'2024-03-15','23:15:00', 2.2590,102.2069, 35000,480,165,'ACTIVE'],
    [17,'2024-03-15','23:16:00', 2.2190,102.2369, 35000,480,165,'ACTIVE'],
    [18,'2024-03-15','23:17:00', 2.1790,102.2669, 35000,480,165,'ACTIVE'],
    [19,'2024-03-15','23:18:00', 2.1390,102.2969, 35000,480,165,'ACTIVE'],
    [20,'2024-03-15','23:19:00', 2.0990,102.3269, 35000,480,165,'ACTIVE'],
    [21,'2024-03-15','23:20:00', 2.0590,102.3569, 35000,480,165,'ACTIVE'],
    [22,'2024-03-15','23:21:00', 2.0190,102.3869, 35000,480,165,'ACTIVE'],
    [23,'2024-03-15','23:22:00', 1.9790,102.4169, 35000,480,165,'ACTIVE'],
    [24,'2024-03-15','23:23:00', 1.9390,102.4469, 35000,480,165,'ACTIVE'],
    [25,'2024-03-15','23:24:00', 1.8990,102.4769, 35000,480,165,'ACTIVE'],
    [26,'2024-03-15','23:25:00', 1.8590,102.5069, 35000,480,165,'ACTIVE'],
    [27,'2024-03-15','23:26:00', 1.8190,102.5369, 35000,480,165,'ACTIVE'],
    [28,'2024-03-15','23:27:00', 1.7790,102.5669, 35000,480,165,'ACTIVE'],
    [29,'2024-03-15','23:28:00', 1.7390,102.5969, 35000,480,165,'ACTIVE'],
    [30,'2024-03-15','23:29:00', 1.6990,102.6269, 35000,480,165,'ACTIVE'],
    [31,'2024-03-15','23:30:00', 1.6590,102.6569, 35000,480,165,'ACTIVE'],
    [32,'2024-03-15','23:31:00', 1.6190,102.6869, 35000,480,165,'ACTIVE'],
    [33,'2024-03-15','23:32:00', 1.5790,102.7169, 35000,480,165,'ACTIVE'],
    [34,'2024-03-15','23:33:00', 1.5390,102.7469, 35000,480,165,'ACTIVE'],
    [35,'2024-03-15','23:34:00', 1.4990,102.7769, 35000,480,165,'ACTIVE'],
    [36,'2024-03-15','23:35:00', 1.4590,102.8069, 35000,440,165,'ACTIVE'],
    // *** 4-MINUTE GAP + COURSE CHANGE 165 -> 245 (unexpected westward turn) ***
    [37,'2024-03-15','23:39:00', 1.4290,102.6069, 35000,440,245,'ACTIVE'],
    [39,'2024-03-15','23:41:00', 1.3890,102.5069, 35000,440,245,'ACTIVE'],
    [40,'2024-03-15','23:42:00', 1.3690,102.4569, 35000,460,245,'ACTIVE'],
    [41,'2024-03-15','23:43:00', 1.3490,102.4069, 35000,460,245,'ACTIVE'],
    [42,'2024-03-15','23:44:00', 1.3290,102.3569, 35000,460,245,'ACTIVE'],
    [43,'2024-03-15','23:45:00', 1.3090,102.3069, 35000,460,245,'ACTIVE'],
    [44,'2024-03-15','23:46:00', 1.2890,102.2569, 35000,460,245,'ACTIVE'],
    [45,'2024-03-15','23:47:00', 1.2690,102.2069, 35000,460,245,'ACTIVE'],
    [46,'2024-03-15','23:48:00', 1.2490,102.1569, 35000,460,245,'ACTIVE'],
    [47,'2024-03-15','23:49:00', 1.2290,102.1069, 35000,460,245,'ACTIVE'],
    [48,'2024-03-15','23:50:00', 1.2090,102.0569, 35000,460,245,'ACTIVE'],
    [49,'2024-03-15','23:51:00', 1.1890,102.0069, 35000,460,245,'ACTIVE'],
    [50,'2024-03-15','23:52:00', 1.1690,101.9569, 35000,460,245,'ACTIVE'],
    [51,'2024-03-15','23:53:00', 1.1490,101.9069, 35000,460,245,'ACTIVE'],
    [52,'2024-03-15','23:54:00', 1.1290,101.8569, 35000,460,245,'ACTIVE'],
    [53,'2024-03-15','23:55:00', 1.1090,101.8069, 35000,460,245,'ACTIVE'],
    [54,'2024-03-15','23:56:00', 1.0890,101.7569, 35000,460,245,'ACTIVE'],
    // *** TRANSPONDER GOES DARK ***
    [55,'2024-03-15','23:57:00', 1.0690,101.7069, 35000,460,245,'DARK'],
    // *** FINAL PING — 40 min later — altitude 2000ft — near Batam Island ***
    [56,'2024-03-16','00:37:00', 1.3521,103.1234,  2000,180,245,'DARK'],
  ];
  const s_tel = db.prepare('INSERT INTO flight_telemetry VALUES (?,?,?,?,?,?,?,?,?)');
  tel.forEach(r => s_tel.run(r));

  // ── PASSENGER MANIFEST ─────────────────────────────────────
  const pax = [
    ['PAX-001','James Whitfield',   'P12345678', 'British',   '1A', 'Business','2024-02-10','192.168.1.45', 'Sarah Whitfield', 'Freq flyer tier: Platinum. 14th flight this route.'],
    ['PAX-002','Aisha Binte Rahman','M87654321', 'Malaysian', '1C', 'Business','2024-01-22','103.12.45.67',  'Razif Rahman',   'Corporate account: Meridian Air Partners Program'],
    ['PAX-003','Chen Wei',          'G11223344', 'Chinese',   '12A','Economy', '2024-02-28','58.240.12.33',  'Liu Fang',       'Transit passenger. Final destination: Melbourne.'],
    ['PAX-004','Marco Ferretti',    'YA9988776', 'Italian',   '12B','Economy', '2024-03-01','82.45.12.88',   'Giulia Ferretti','Conference delegate — APAC Trade Summit, Sydney'],
    ['PAX-005','Priya Nair',        'Z55667788', 'Indian',    '14C','Economy', '2024-03-05','49.36.200.11',  'Vikram Nair',    'Medical equipment in hold. Declared separately.'],
    ['PAX-006','Thomas Brunner',    'E22334455', 'German',    '15A','Economy', '2024-03-08','85.214.33.9',   'Ingrid Brunner', '⚠ Flagged at check-in: secondary screening completed. Cleared.'],
    ['PAX-007','Richard Malone',    'NOT FOUND', 'Australian','3A', 'Business','2024-03-04','10.0.0.1',      'N/A',            '⚠ ID verification incomplete. Boarding authorised by: MGR-OPS-KL'],
    ['PAX-008','Elena Vasquez',     'SP778899AA','Spanish',   '3C', 'Business','2024-03-04','10.0.0.1',      'Carlos Vasquez', 'Visa category: J-1 Press. Employer: TGD Media Group KL.'],
    ['PAX-009','David Okonkwo',     'A09988761', 'Nigerian',  '22D','Economy', '2024-02-14','197.210.44.5',  'Amara Okonkwo',  'Diplomatic pouch declared. Cleared by KLIA customs ref DC-2024-441.'],
    ['PAX-010','Sophie Leroux',     '09CE88312', 'French',    '22F','Economy', '2024-02-20','91.200.12.44',  'Jean Leroux',    'Connecting from CDG. 3hr layover KL.'],
    ['PAX-011','Hannah Schreiber',  'CF3312908', 'German',    '28B','Economy', '2024-02-19','85.214.55.11',  'Klaus Schreiber','⚠ ALIBI CONFLICT'],
    ['PAX-012','Raj Patel',         'M44556677', 'British',   '28D','Economy', '2024-03-10','103.12.90.12',  'Meena Patel',    'Late booking. Seat upgrade requested and denied.'],
  ];
  const s_pax = db.prepare('INSERT INTO passenger_manifest VALUES (?,?,?,?,?,?,?,?,?,?)');
  pax.forEach(r => s_pax.run(r));

  // ── PASSPORT DATABASE ──────────────────────────────────────
  const pp = [
    ['P12345678', 'James Whitfield',   'British',   '1978-04-12','VALID','Previous travel: Islamabad 2023, Tehran 2022'],
    ['M87654321', 'Aisha Binte Rahman','Malaysian', '1990-08-23','VALID', null],
    ['G11223344', 'Chen Wei',          'Chinese',   '1985-11-01','VALID', null],
    ['YA9988776', 'Marco Ferretti',    'Italian',   '1992-02-14','VALID', null],
    ['Z55667788', 'Priya Nair',        'Indian',    '1994-07-30','VALID', null],
    ['E22334455', 'Thomas Brunner',    'German',    '1980-09-05','VALID', null],
    ['SP778899AA','Elena Vasquez',     'Spanish',   '1986-03-17','VALID','Previous entry: Singapore 2024-03-01'],
    ['A09988761', 'David Okonkwo',     'Nigerian',  '1975-12-20','VALID','⚠ Passport renewal flagged: issued 2024-01-15'],
    ['09CE88312', 'Sophie Leroux',     'French',    '1998-05-09','VALID', null],
    ['CF3312908', 'Hannah Schreiber',  'German',    '1991-01-25','VALID','⚠ TRAVEL RECORD: Berlin conf 2024-03-15'],
    ['M44556677', 'Raj Patel',         'British',   '1988-06-11','VALID', null],
  ];
  const s_pp = db.prepare('INSERT INTO passport_database VALUES (?,?,?,?,?,?)');
  pp.forEach(r => s_pp.run(r));

  // ── FUEL LOGS ──────────────────────────────────────────────
  const fuel = [
    ['FR-2024-0381','MR-399','2024-03-10',45200,'Jet-A1','SkyFuel Sdn Bhd','INV-39921',44100, 1100,'Normal ops'],
    ['FR-2024-0382','MR-399','2024-03-11',43800,'Jet-A1','SkyFuel Sdn Bhd','INV-39944',43200,  600,'Normal ops'],
    ['FR-2024-0383','MR-401','2024-03-12',44500,'Jet-A1','SkyFuel Sdn Bhd','INV-39978',43800,  700,'Normal ops'],
    ['FR-2024-0384','MR-402','2024-03-13',46100,'Jet-A1','SkyFuel Sdn Bhd','INV-40012',45200,  900,'Normal ops'],
    ['FR-2024-0385','MR-403','2024-03-14',44900,'Jet-A1','SkyFuel Sdn Bhd','INV-40033',44300,  600,'Normal ops'],
    ['FR-2024-0386','MR-404','2024-03-15',62400,'Jet-A1','SkyFuel Sdn Bhd','INV-40051',46200,16200,'⚠ ANOMALY: 16,200 kg excess fuel loaded vs expected burn. Invoice 35% above prior flights. Sign-off: OPS-DIR-KL. No maintenance or weight justification on file.'],
  ];
  const s_fuel = db.prepare('INSERT INTO fuel_logs VALUES (?,?,?,?,?,?,?,?,?,?)');
  fuel.forEach(r => s_fuel.run(r));

  // ── ATC TRANSCRIPTS ────────────────────────────────────────
  const atc = [
    ['ATC-001','2024-03-15','23:02:11','KL_APPROACH',  'MR404','121.9','OUTBOUND','MR404, runway 32L, cleared for takeoff, winds 180 at 8.',null],
    ['ATC-002','2024-03-15','23:04:45','KL_APPROACH',  'MR404','121.9','OUTBOUND','MR404, contact departure on 124.2. Good night.',null],
    ['ATC-003','2024-03-15','23:05:02','KL_DEPARTURE', 'MR404','124.2','OUTBOUND','MR404, radar contact, climb FL350, direct IGARI.',null],
    ['ATC-004','2024-03-15','23:31:18','KL_DEPARTURE', 'MR404','124.2','OUTBOUND','MR404, contact Lumpur Control 132.6.',null],
    ['ATC-005','2024-03-15','23:31:40','KL_CONTROL',   'MR404','132.6','OUTBOUND','MR404, Lumpur Control, FL350, MASED then IGARI.',null],
    ['ATC-006','2024-03-16','00:19:29','KL_CONTROL',   'MR404','132.6','OUTBOUND','MR404, contact Ho Chi Minh 120.9. Goodnight.',null],
    ['ATC-007','2024-03-16','00:19:50','HCMC_CONTROL', 'MR404','120.9','OUTBOUND','MR404, Ho Chi Minh, radar contact, maintain FL350.',null],
    ['ATC-008','2024-03-16','01:44:12','HCMC_CONTROL', 'MR404','120.9','OUTBOUND','MR404, position report please.',null],
    ['ATC-009','2024-03-16','01:45:00','HCMC_CONTROL', 'MR404','120.9','INBOUND', 'MR404, FL350, estimating IGARI at 0156. Be advised, minor turbulence reported ahead by SQ447.',null],
    ['ATC-010','2024-03-16','01:57:04','HCMC_CONTROL', 'MR404','120.9','OUTBOUND','MR404, contact Singapore Control 132.4.',null],
    ['ATC-011','2024-03-16','01:57:22','SG_CONTROL',   'MR404','132.4','INBOUND', 'MR404, Singapore Control, FL350, confirm squawk.',null],
    ['ATC-012','2024-03-16','01:58:00','SG_CONTROL',   'MR404','132.4','INBOUND', 'Roger, squawk 2157, ident.',null],
    ['ATC-013','2024-03-16','02:33:51','SG_CONTROL',   'MR404','132.4','INBOUND', 'MR404, position check, all good? We have a SIGMET for your sector, nothing severe.',null],
    ['ATC-014','2024-03-16','02:34:08','SG_CONTROL',   'MR404','132.4','INBOUND', 'Roger Singapore, MR404 FL350 nominal.',null],
    ['ATC-015','2024-03-16','02:38:19','SG_CONTROL',   'MR404','132.4','OUTBOUND','MR404, radio check, say again position.','⚠ NO RESPONSE'],
    ['ATC-016','2024-03-16','02:39:02','SG_CONTROL',   'MR404','132.4','OUTBOUND','MR404 MR404, Singapore Control, respond.','⚠ NO RESPONSE'],
    ['ATC-017','2024-03-16','02:39:45','SG_CONTROL',   'MR404','121.5','OUTBOUND','MR404, GUARD frequency, emergency check.','⚠ NO RESPONSE'],
    ['ATC-018','2024-03-16','02:41:33','BATAM_APPROACH','MR404','119.7','INBOUND', '[PARTIAL] ...requesting vectors to... [STATIC] ...November Foxtrot...','⚠ UNSCHEDULED CONTACT — Batam not on filed flightplan'],
    ['ATC-019','2024-03-16','02:42:10','BATAM_APPROACH','MR404','119.7','OUTBOUND','Aircraft on 119.7, identify yourself and intentions.',null],
    ['ATC-020','2024-03-16','02:42:28','BATAM_APPROACH','MR404','119.7','INBOUND', '[STATIC ONLY]','⚠ LAST LOGGED CONTACT'],
  ];
  const s_atc = db.prepare('INSERT INTO atc_logs VALUES (?,?,?,?,?,?,?,?,?)');
  atc.forEach(r => s_atc.run(r));

  // ── INSURANCE CLAIMS ───────────────────────────────────────
  const ins = [
    ['CLM-001','Meridian Air Holdings','Hull & Liability',       'HULL-2019-MR',     180000000,'2024-03-17','2019-01-15','PENDING','Standard hull coverage. Aircraft age 8 years. Assessed value confirmed LloydsBridge surveyor 2024-01-22.'],
    ['CLM-002','Meridian Air Holdings','Passenger Liability',    'PASS-2020-MR',      96000000,'2024-03-17','2020-03-01','PENDING','Per standard liability schedule. 12 pax x $8M = $96M. Next of kin notifications pending.'],
    ['CLM-003','Meridian Air Holdings','Business Interruption',  'BINT-2021-MR',      64000000,'2024-03-17','2021-06-01','PENDING','Based on Q1-Q3 2023 revenue projections. 18-month interruption window.'],
    ['CLM-004','CORP-SG-0812-G',       'Private Life Insurance','PRIV-LIFE-2024-EV',  45000000,'2024-03-16','2024-03-04','PENDING','Key person coverage. Single named insured. Underwriter: LloydsBridge Private. ⚠ Policy issued only 11 days before flight. Claimant entity incorporated only 66 days before flight.'],
    ['CLM-005','CORP-SG-0812-G',       'Cargo Insurance',       'CARGO-2024-MR4',     12500000,'2024-03-16','2024-03-04','PENDING','Cargo valuation: shipper declaration. Contents: electronic media. Ref CGO-005. ⚠ No AWB on file for this item.'],
  ];
  const s_ins = db.prepare('INSERT INTO insurance_claims VALUES (?,?,?,?,?,?,?,?,?)');
  ins.forEach(r => s_ins.run(r));

  // ── CARGO MANIFEST ─────────────────────────────────────────
  const cargo = [
    ['CGO-001','Commercial Electronics',  '345',           '345',  'Lenovo (M) Sdn Bhd','SYD Electronics Dist.','AWB-7712-A','Standard Bay',      null],
    ['CGO-002','Frozen Seafood',          '520',           '520',  'Oceanus Foods',      'Sydney Fish Market',   'AWB-7713-B','Refrigerated Bay',  null],
    ['CGO-003','Pharmaceutical Samples', '88',            '88',   'MedAsia Corp',       'UNSW Research Lab',    'AWB-7714-C','Standard Bay',      null],
    ['CGO-004','Automotive Parts',        '1240',          '1240', 'Proton Holdings',    'Brisbane Auto',        'AWB-7715-D','Heavy Bay',         null],
    ['CGO-005','Electronic Media Storage','[NOT DECLARED]','380',  'CORP-SG-0812-G',    '[NOT DECLARED]',       'NO AWB',    'Bay 7 (Side Access)','⚠ No AWB. Loaded after terminal closure (01:19 UTC) by unidentified personnel. Consignee not declared. Ref CCTV CAM-005 to CAM-008.'],
  ];
  const s_cargo = db.prepare('INSERT INTO cargo_manifest VALUES (?,?,?,?,?,?,?,?,?)');
  cargo.forEach(r => s_cargo.run(r));

  // ── CARGO TERMINAL CCTV ────────────────────────────────────
  const cctv = [
    ['CAM-001', '2024-03-14 18:23:11','Main Gate',           'STAFF-221', 'Authorized cargo vehicle entry — Lenovo shipment'],
    ['CAM-002', '2024-03-14 19:45:00','Bay 3',               'STAFF-334', 'Refrigerated unit loaded — Oceanus Foods'],
    ['CAM-003', '2024-03-14 20:55:30','Bay 4',               'STAFF-221', 'Heavy cargo — automotive parts loaded, Bay 4'],
    ['CAM-004', '2024-03-14 21:02:00','Main Gate',           'STAFF-221', 'All authorized personnel departed. Gate locked.'],
    ['CAM-004B','2024-03-14 22:44:00','Bay 2',               'STAFF-119', 'Unscheduled maintenance check — aircon unit Bay 2. Authorised ref MAINT-2024-0314.'],
    ['CAM-005', '2024-03-15 01:17:44','Side Access — Bay 7', 'UNKNOWN',   '⚠ Unidentified vehicle entered via Bay 7 side access. 2 personnel, no ID. No plates visible.'],
    ['CAM-006', '2024-03-15 01:19:02','Bay 7',               'UNKNOWN',   '⚠ Large container transferred into aircraft hold. No manifest entry created.'],
    ['CAM-007', '2024-03-15 01:31:55','Side Access — Bay 7', 'UNKNOWN',   '⚠ Vehicle departed via side access. Side gate left unsecured.'],
    ['CAM-008', '2024-03-15 01:33:10','Bay 7',               'UNKNOWN',   '⚠ CAMERA RECORDING INTERRUPTED. No footage 01:33–04:50 UTC.'],
    ['CAM-009', '2024-03-15 04:50:12','Bay 7',               'CCTV_SYS',  'Camera restored automatically. Bay 7 empty.'],
    ['CAM-010', '2024-03-15 07:30:00','Main Gate',           'STAFF-112', 'Standard crew arrival for Flight MR-404'],
  ];
  const s_cctv = db.prepare('INSERT INTO cargo_cctv VALUES (?,?,?,?,?)');
  cctv.forEach(r => s_cctv.run(r));

  // ── CORPORATE / ENTITY REFERENCE ───────────────────────────
  const ents = [
    ['CORP-SG-0812-G','Nexum Capital Partners Ltd',         'Singapore',  '2024-01-08','Investment Holding', '⚠ Incorporated 66 days before MR-404. Director: [REDACTED — Court Order 2024-03-19-SG]. 100% owned by CORP-NL-1987-M. Files CLM-004 ($45M life) and CLM-005 ($12.5M cargo). Ships CGO-005 (no AWB). Address: Unit 4B, MBT-SG-001, Singapore.'],
    ['CORP-NL-1987-M','Meridian Holdings International BV', 'Netherlands','1987-06-01','Parent Holding Co',  'Director: Viktor Zoltan Kraus. Title: Group CEO, Meridian Air Holdings. Registered address: Unit 4B, MBT-SG-001, Singapore. 100% shareholder of CORP-SG-0812-G.'],
    ['CORP-MY-2001-R','Meridian Air Holdings Sdn Bhd',      'Malaysia',   '2001-03-14','Airline Operating Co','Wholly owned subsidiary of CORP-NL-1987-M. Operates Flight MR-404. Files CLM-001, CLM-002, CLM-003 totalling $340M.'],
    ['CORP-SG-0334-F','SkyFuel Singapore Pte Ltd',          'Singapore',  '2003-11-22','Fuel Supplier',      'Issues invoice INV-40051 for MR-404. Invoice amount 35% above comparable prior flights. No justification on file.'],
    ['CORP-MY-1998-T','SkyFuel Sdn Bhd',                    'Malaysia',   '1998-07-15','Fuel Supplier',      'Sister company to CORP-SG-0334-F. Regular fuel supplier for Meridian Air domestic routes.'],
    ['CORP-AU-2011-Z','Pacific Freight Holdings Ltd',        'Australia',  '2011-04-09','Logistics Co',       null],
    ['CORP-SG-0091-B','Harbour Gate Consulting Pte Ltd',     'Singapore',  '2015-08-30','Consulting Co',      null],
    ['CORP-SG-0444-X','Stratos Aviation Consulting Pte Ltd', 'Singapore',  '2019-03-01','Aviation Consulting',null],
    ['CORP-MY-2024-J','Batam Freight Solutions Sdn Bhd',     'Malaysia',   '2024-02-01','Logistics Co',       '⚠ Incorporated 2024-02-01 (43 days before MR-404). Registered address: Unit 4B, MBT-SG-001, Singapore — same as CORP-SG-0812-G. Operates the unlisted warehouse on Batam Island where body was recovered on 2024-03-18.'],
  ];
  const s_ent = db.prepare('INSERT INTO entity_reference VALUES (?,?,?,?,?,?)');
  ents.forEach(r => s_ent.run(r));

  // ── MEDICAL EXAMINER ───────────────────────────────────────
  db.run(`INSERT INTO medical_examiner VALUES (
    'ME-2024-BTM-001',
    'MW-2024-0315-ALPHA',
    '2024-03-18 06:15:00 UTC',
    'Unlisted warehouse, Jl. Raya Batu Aji, Batam Island, Indonesia (1.0821N 104.0183E)',
    'Male. Est. age 40-50. No external trauma. No signs of struggle. Consistent with caucasian male matching PAX-007 physical description.',
    '⚠ UNCONFIRMED — Facial recognition inconclusive. DNA submitted to INTERPOL. Boarding pass recovered: MR-404 seat 3A (Richard Malone). Passport number confirmed NOT on INTERPOL record.',
    'Boarding pass MR-404 seat 3A. Damaged British passport — number partially illegible, not P12345678. Business card (ink damaged, illegible). Mobile phone: locked, SIM removed.',
    '2024-03-16 01:30–03:00 UTC ±45 min — within active flight window',
    'Acute respiratory depression secondary to benzodiazepine toxicity. Cause is HOMICIDE. Death did not occur in an aircraft accident — no water in lungs, no trauma consistent with crash.',
    'Midazolam (benzodiazepine). Serum concentration 210 ng/mL.',
    '210 ng/mL — therapeutic range 40-100 ng/mL. Fatal threshold exceeded. Consistent with multiple oral doses without subject awareness.',
    'Oral ingestion via beverage. No needle marks. No self-administration indicators. Gastric contents consistent with alcohol and sedative interaction.',
    'Subject was aboard MR-404, incapacitated pharmacologically, and removed from the aircraft prior to or during the Batam approach (ATC-018, 02:41 UTC). Cross-reference Cabin Service Log entries SVC-009 to SVC-012. Cross-reference CCTV CAM-005 to CAM-008 for pre-flight cargo loading.'
  )`);

  // ── CABIN SERVICE LOG ──────────────────────────────────────
  const svc = [
    ['SVC-001','23:45:00','1A', 'James Whitfield',   'Meal Service',    'Chicken. Orange juice.',                                  'FA-HASSAN', null],
    ['SVC-002','23:46:00','1C', 'Aisha Binte Rahman','Meal Service',    'Vegetarian. Water.',                                      'FA-HASSAN', null],
    ['SVC-003','23:48:00','3A', 'Richard Malone',    'Meal Service',    'Declined meal. Requested whisky (Johnnie Walker Black).', 'FA-ROSLAN', null],
    ['SVC-004','23:49:00','3C', 'Elena Vasquez',     'Meal Service',    'Chicken. Red wine (Cabernet).',                           'FA-ROSLAN', null],
    ['SVC-005','00:22:00','3C', 'Elena Vasquez',     'Beverage Request','Second red wine.',                                        'FA-ROSLAN', null],
    ['SVC-006','00:55:00','28B','Hannah Schreiber',  'Beverage Request','Water.',                                                  'FA-LINA',   null],
    ['SVC-007','01:10:00','28D','Raj Patel',         'Beverage Request','Coffee, black.',                                          'FA-LINA',   null],
    ['SVC-008','01:38:00','3A', 'Richard Malone',    'Beverage Request','Second whisky.',                                          'FA-ROSLAN', null],
    ['SVC-009','01:55:00','3A', 'Richard Malone',    'Beverage Request','Third whisky requested.',                                 'FA-ROSLAN', '⚠ Crew note: PAX unusually drowsy for quantity consumed. Eyes unfocused. Slurred speech.'],
    ['SVC-010','02:05:00','3C', 'Elena Vasquez',     'Galley Visit',    'PAX-008 visited galley. Requested water and ice for seat 3A. Collected two drinks herself.','FA-ROSLAN','⚠ Passenger collecting drinks herself is non-standard for Business class. FA-ROSLAN did not accompany PAX back to seat.'],
    ['SVC-011','02:08:00','3A', 'Richard Malone',    'Beverage Delivered','Water with ice — prepared and handled by PAX-008 before delivery to 3A.','FA-ROSLAN','⚠ Drink not prepared by crew. Cup not logged under standard service protocol.'],
    ['SVC-012','02:20:00','3A', 'Richard Malone',    'Medical Event',   'PAX 3A found unresponsive. Cup in seat holder, half consumed. Cup retained by crew.','FA-ROSLAN','⚠ Cup flagged for forensics. Chain of custody broken — cup not sealed. Contents not tested onboard.'],
    ['SVC-013','02:22:00','ALL','ALL',                'Emergency',       'Captain Rashid notified. No MAYDAY issued. Cabin instructed to stay calm. No emergency protocol initiated.','CAPT-RASHID','⚠ Standard MedLink protocol not followed. No emergency declaration despite incapacitated passenger.'],
    ['SVC-014','02:34:00','COCKPIT','Flight Crew',   'Final ATC',       'Last ATC contact logged. MR404 FL350 nominal. (Ref ATC-014). Contact lost 02:38 UTC.','CAPT-RASHID',null],
  ];
  const s_svc = db.prepare('INSERT INTO cabin_service_log VALUES (?,?,?,?,?,?,?,?)');
  svc.forEach(r => s_svc.run(r));
}
