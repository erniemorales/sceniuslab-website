#!/usr/bin/env node
// Port cleanup and artifact removal utility
// Usage: pnpm clean

const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3100;
const ROOT = path.join(__dirname, "..");

function log(msg) {
  console.log(`[cleanup] ${msg}`);
}

// Kill processes on port
function killPort(port) {
  try {
    if (process.platform === "win32") {
      const result = execSync(`netstat -ano | findstr :${port}`, { encoding: "utf-8" });
      const pids = [...new Set(result.split("\n").map((l) => l.trim().split(/\s+/).pop()).filter(Boolean))];
      pids.forEach((pid) => {
        try { execSync(`taskkill /PID ${pid} /F`); } catch {}
      });
    } else {
      const result = execSync(`lsof -ti:${port}`, { encoding: "utf-8" }).trim();
      if (result) {
        execSync(`kill -9 ${result}`);
        log(`Killed process(es) on port ${port}: ${result}`);
      }
    }
  } catch {
    log(`Port ${port} is already free.`);
  }
}

// Remove build artifacts
function cleanArtifacts() {
  const targets = [".next", "node_modules/.cache"];
  targets.forEach((target) => {
    const full = path.join(ROOT, target);
    if (fs.existsSync(full)) {
      fs.rmSync(full, { recursive: true, force: true });
      log(`Removed ${target}`);
    }
  });
}

log(`Cleaning port ${PORT} and build artifacts...`);
killPort(PORT);
cleanArtifacts();
log("Cleanup complete.");
