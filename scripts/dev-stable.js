#!/usr/bin/env node
// Development server monitor with auto-recovery
// Usage: pnpm dev:stable

const { spawn } = require("child_process");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3100;
const MAX_RETRIES = 5;
const RETRY_DELAY_MS = 3000;
const LOGS_DIR = path.join(__dirname, "..", "logs");

// Ensure logs directory exists
if (!fs.existsSync(LOGS_DIR)) {
  fs.mkdirSync(LOGS_DIR, { recursive: true });
}

const logStream = fs.createWriteStream(path.join(LOGS_DIR, "dev.log"), { flags: "a" });
const errorStream = fs.createWriteStream(path.join(LOGS_DIR, "error.log"), { flags: "a" });

function log(msg) {
  const timestamp = new Date().toISOString();
  const line = `[${timestamp}] ${msg}`;
  console.log(line);
  logStream.write(line + "\n");
}

function logError(msg) {
  const timestamp = new Date().toISOString();
  const line = `[${timestamp}] ERROR: ${msg}`;
  console.error(line);
  errorStream.write(line + "\n");
}

let retries = 0;

function startServer() {
  log(`Starting Next.js dev server on port ${PORT} (attempt ${retries + 1}/${MAX_RETRIES})`);

  const server = spawn("npx", ["next", "dev", "-p", String(PORT)], {
    stdio: ["inherit", "pipe", "pipe"],
    env: {
      ...process.env,
      NODE_OPTIONS: "--max-old-space-size=4096",
    },
    cwd: path.join(__dirname, ".."),
  });

  server.stdout.on("data", (data) => {
    const text = data.toString();
    process.stdout.write(text);
    logStream.write(text);
  });

  server.stderr.on("data", (data) => {
    const text = data.toString();
    process.stderr.write(text);
    errorStream.write(text);
  });

  server.on("close", (code) => {
    if (code !== 0 && code !== null) {
      logError(`Server exited with code ${code}`);
      retries++;
      if (retries < MAX_RETRIES) {
        log(`Restarting in ${RETRY_DELAY_MS / 1000}s...`);
        setTimeout(startServer, RETRY_DELAY_MS);
      } else {
        logError(`Max retries (${MAX_RETRIES}) reached. Giving up.`);
        process.exit(1);
      }
    } else {
      log("Server stopped cleanly.");
    }
  });

  process.on("SIGINT", () => {
    log("Received SIGINT, shutting down...");
    server.kill("SIGTERM");
    process.exit(0);
  });

  process.on("SIGTERM", () => {
    log("Received SIGTERM, shutting down...");
    server.kill("SIGTERM");
    process.exit(0);
  });
}

startServer();
