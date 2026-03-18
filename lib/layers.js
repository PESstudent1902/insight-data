'use strict';

// Packages match the briefing document (ALPHA→ECHO)
const LAYERS = [

  // ── PACKAGE ALPHA (immediate) ──────────────────────────────
  {
    id: 'A1', package: 'ALPHA', packageLabel: 'PKG ALPHA',
    name: 'Flight Telemetry',
    table: 'flight_telemetry',
    unlockMins: 0,
    icon: '📡',
    desc: 'Raw telemetry pings from MR-404. GPS coordinates, altitude, speed, heading and transponder status throughout the flight.'
  },
  {
    id: 'A2', package: 'ALPHA', packageLabel: 'PKG ALPHA',
    name: 'Passenger Manifest',
    table: 'passenger_manifest',
    unlockMins: 0,
    icon: '🪪',
    desc: 'Official booking records for all 12 passengers. Includes seat assignments, booking dates, IP addresses and flagged entries.'
  },
  {
    id: 'A3', package: 'ALPHA', packageLabel: 'PKG ALPHA',
    name: 'Passport Database',
    table: 'passport_database',
    unlockMins: 0,
    icon: '🛂',
    desc: 'INTERPOL cross-reference database extract. Passport validity, nationality, date of birth and travel flags per passenger.'
  },

  // ── PACKAGE BRAVO (T+120 min) ──────────────────────────────
  {
    id: 'B1', package: 'BRAVO', packageLabel: 'PKG BRAVO',
    name: 'Fuel Records',
    table: 'fuel_logs',
    unlockMins: 120,
    icon: '⛽',
    desc: 'Fuel procurement and consumption records. Covers MR-404 and five preceding flights. Cross-reference with telemetry.'
  },

  // ── PACKAGE CHARLIE (T+240 min) ────────────────────────────
  {
    id: 'C1', package: 'CHARLIE', packageLabel: 'PKG CHARLIE',
    name: 'ATC Transcripts',
    table: 'atc_logs',
    unlockMins: 240,
    icon: '📻',
    desc: 'Air Traffic Control communication transcripts. Covers KL Approach through Singapore Control — including final contact at 02:34 UTC.'
  },

  // ── PACKAGE DELTA (T+330 min) ──────────────────────────────
  {
    id: 'D1', package: 'DELTA', packageLabel: 'PKG DELTA',
    name: 'Insurance Claims',
    table: 'insurance_claims',
    unlockMins: 330,
    icon: '📋',
    desc: 'Claims filed with LloydsBridge after the disappearance. Includes hull, passenger liability, business interruption and private life insurance.'
  },
  {
    id: 'D2', package: 'DELTA', packageLabel: 'PKG DELTA',
    name: 'Cargo Manifest',
    table: 'cargo_manifest',
    unlockMins: 330,
    icon: '📦',
    desc: 'Official cargo manifest filed with KLIA Cargo Authority. Five items declared — one with no airway bill and no consignee on record.'
  },
  {
    id: 'D3', package: 'DELTA', packageLabel: 'PKG DELTA',
    name: 'Cargo Terminal CCTV',
    table: 'cargo_cctv',
    unlockMins: 330,
    icon: '🎥',
    desc: 'KLIA cargo terminal entry/exit log from 2024-03-14 to 2024-03-15. Covers all personnel movements in and around the aircraft hold.'
  },
  {
    id: 'D4', package: 'DELTA', packageLabel: 'PKG DELTA',
    name: 'Corporate Registry',
    table: 'entity_reference',
    unlockMins: 330,
    icon: '🏛',
    desc: 'ACRA Singapore and MAS corporate registry extract. Entity codes, directors and ownership structures referenced across the investigation.'
  },

  // ── PACKAGE ECHO (T+420 min) ───────────────────────────────
  {
    id: 'E1', package: 'ECHO', packageLabel: 'PKG ECHO',
    name: 'Medical Examiner',
    table: 'medical_examiner',
    unlockMins: 420,
    icon: '🔬',
    desc: 'Post-mortem examination of the body found at the Batam Island facility. Cause of death, toxicology and forensic timeline.'
  },
  {
    id: 'E2', package: 'ECHO', packageLabel: 'PKG ECHO',
    name: 'Cabin Service Log',
    table: 'cabin_service_log',
    unlockMins: 420,
    icon: '🍽',
    desc: 'Galley service record for Flight MR-404. All food and beverage orders by seat, service timestamps and crew notes.'
  },
];

module.exports = { LAYERS };
