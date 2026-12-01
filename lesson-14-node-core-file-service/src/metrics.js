const os = require("node:os");
const { performance } = require("node:perf_hooks");

const startedAt = performance.now();
let requests = 0;
let errors = 0;

function recordRequest() { requests++; }
function recordError() { errors++; }

function snapshot() {
  const mem = process.memoryUsage();
  return {
    uptimeSeconds: Math.round((performance.now() - startedAt) / 1000),
    requests,
    errors,
    pid: process.pid,
    platform: os.platform(),
    memoryMB: {
      rss: +(mem.rss / 1024 / 1024).toFixed(2),
      heapUsed: +(mem.heapUsed / 1024 / 1024).toFixed(2),
      external: +(mem.external / 1024 / 1024).toFixed(2)
    }
  };
}

module.exports = { recordRequest, recordError, snapshot };
