import "dotenv/config";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { initDb, createShout, listShouts } from "./db.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const app = express();
const port = Number(process.env.PORT || 3000);
const appName = process.env.APP_NAME || "Demo App";
const allowAnon = String(process.env.ALLOW_ANON || "true").toLowerCase() === "true";

app.use(express.json());

// Enable CORS for frontend
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Headers", "Content-Type");
  res.header("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  if (req.method === "OPTIONS") return res.sendStatus(200);
  next();
});

app.get("/health", (req, res) => {
  res.json({ ok: true, appName });
});

app.get("/api/shouts", async (req, res) => {
  const data = await listShouts();
  res.json({ items: data });
});

app.post("/api/shouts", async (req, res) => {
  const { name, message } = req.body || {};
  if (!message || String(message).trim().length < 2) {
    return res.status(400).json({ error: "Message too short" });
  }
  if (!allowAnon && (!name || String(name).trim().length < 2)) {
    return res.status(400).json({ error: "Name required" });
  }
  const record = await createShout({
    name: (name && String(name).trim()) || "Anonymous",
    message: String(message).trim()
  });
  res.status(201).json({ item: record });
});

await initDb();

app.listen(port, () => {
  console.log(`${appName} backend listening on ${port}`);
});
