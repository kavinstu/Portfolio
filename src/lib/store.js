// Frontend-only data layer. No backend, no network calls.
// All portfolio content and admin auth live in the browser's localStorage,
// seeded from src/data/defaultData.js on first load.
import { defaultPortfolioData, defaultAuth } from "../data/defaultData";

const DATA_KEY = "kp_portfolio_data_v1";
const AUTH_KEY = "kp_auth_creds_v1";
const SESSION_KEY = "kp_session_v1";

const SECTIONS = ["profile", "skills", "projects", "hackathons", "education", "trackRecord"];

// Small helper so every store call keeps the same async shape the
// components already expect (they were written against an HTTP API).
const delay = (v, ms = 120) => new Promise((resolve) => setTimeout(() => resolve(v), ms));

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function writeJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function ensureSeeded() {
  if (!localStorage.getItem(DATA_KEY)) {
    writeJSON(DATA_KEY, defaultPortfolioData);
  }
  if (!localStorage.getItem(AUTH_KEY)) {
    writeJSON(AUTH_KEY, defaultAuth);
  }
}

// ---------- Public read ----------
export function fetchPortfolio() {
  ensureSeeded();
  const data = readJSON(DATA_KEY, defaultPortfolioData);
  return delay(data);
}

// ---------- Auth ----------
export function login(username, password) {
  ensureSeeded();
  const creds = readJSON(AUTH_KEY, defaultAuth);
  if ((username || "").trim() !== creds.username || password !== creds.password) {
    const err = new Error("Incorrect username or password");
    err.response = { data: { error: "Incorrect username or password" } };
    return Promise.reject(err);
  }
  const token = `local-${Date.now()}-${Math.round(Math.random() * 1e6)}`;
  writeJSON(SESSION_KEY, { token, username: creds.username });
  return delay({ token, username: creds.username });
}

export function verifyToken() {
  const session = readJSON(SESSION_KEY, null);
  const token = localStorage.getItem("kp_token");
  if (!session || !token || session.token !== token) {
    const err = new Error("Invalid or expired token");
    err.response = { data: { error: "Invalid or expired token" } };
    return Promise.reject(err);
  }
  return delay({ ok: true, username: session.username });
}

export function changePassword(newPassword) {
  ensureSeeded();
  const creds = readJSON(AUTH_KEY, defaultAuth);
  writeJSON(AUTH_KEY, { ...creds, password: newPassword });
  return delay({ ok: true });
}

// ---------- Writes ----------
export function saveSection(section, data) {
  if (!SECTIONS.includes(section)) {
    const err = new Error("Unknown section");
    err.response = { data: { error: "Unknown section" } };
    return Promise.reject(err);
  }
  ensureSeeded();
  const db = readJSON(DATA_KEY, defaultPortfolioData);
  db[section] = data;
  writeJSON(DATA_KEY, db);
  return delay({ ok: true, section, data: db[section] });
}

// ---------- "Uploads" ----------
// No server to store files on, so images are inlined as base64 data URLs
// and saved straight into the portfolio JSON in localStorage.
export function uploadImage(file) {
  return new Promise((resolve, reject) => {
    if (!file) return reject(new Error("No image uploaded"));
    if (!/^image\//.test(file.type)) return reject(new Error("Only image files are allowed"));
    if (file.size > 8 * 1024 * 1024) return reject(new Error("Image must be under 8MB"));
    const reader = new FileReader();
    reader.onload = () => resolve({ url: reader.result });
    reader.onerror = () => reject(new Error("Couldn't read image file"));
    reader.readAsDataURL(file);
  });
}

// ---------- Reset helper (handy for the demo / re-testing) ----------
export function resetPortfolioData() {
  writeJSON(DATA_KEY, defaultPortfolioData);
  writeJSON(AUTH_KEY, defaultAuth);
  return delay(defaultPortfolioData);
}
