const fs = require("node:fs");
const path = require("node:path");

const logDir = path.join(__dirname, "..", "logs");
fs.mkdirSync(logDir, { recursive: true });
const logStream = fs.createWriteStream(path.join(logDir, "app.log"), { flags: "a" });

function log(level, message, details = {}) {
  const entry = JSON.stringify({
    timestamp: new Date().toISOString(),
    level,
    message,
    ...details
  });
  console.log(entry);
  logStream.write(entry + "\\n");
}

module.exports = {
  info: (message, details) => log("INFO", message, details),
  error: (message, details) => log("ERROR", message, details),
  close: () => new Promise(resolve => logStream.end(resolve))
};
