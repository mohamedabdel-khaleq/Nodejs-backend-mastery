const cluster = require("cluster");
const os = require("os");
const http = require("http");

const PORT = Number(process.env.PORT || 3000);
const workerCount = os.cpus().length;

if (cluster.isPrimary) {
  console.log(`Primary started. PID: ${process.pid}`);
  console.log(`CPU cores detected: ${workerCount}`);

  for (let i = 0; i < workerCount; i++) {
    cluster.fork();
  }

  cluster.on("online", (worker) => {
    console.log(`Worker online. PID: ${worker.process.pid}`);
  });

  cluster.on("exit", (worker, code, signal) => {
    console.warn(
      `Worker ${worker.process.pid} exited (code: ${code}, signal: ${signal || "none"}).`
    );

    // Simple demo respawn policy. In production, add crash-loop protection/backoff.
    console.log("Starting a replacement worker...");
    cluster.fork();
  });
} else {
  const startedAt = new Date();

  const server = http.createServer((req, res) => {
    const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);

    res.setHeader("Content-Type", "application/json; charset=utf-8");

    if (url.pathname === "/") {
      res.writeHead(200);
      res.end(JSON.stringify({
        message: "Hello from the Node.js Cluster server!",
        workerPid: process.pid,
        route: "/"
      }, null, 2));
      return;
    }

    if (url.pathname === "/worker") {
      res.writeHead(200);
      res.end(JSON.stringify({
        workerPid: process.pid,
        workerStartedAt: startedAt.toISOString(),
        uptimeSeconds: Math.round(process.uptime())
      }, null, 2));
      return;
    }

    if (url.pathname === "/health") {
      res.writeHead(200);
      res.end(JSON.stringify({
        status: "ok",
        workerPid: process.pid,
        timestamp: new Date().toISOString()
      }, null, 2));
      return;
    }

    if (url.pathname === "/crash") {
      res.writeHead(200);
      res.end(JSON.stringify({
        message: `Worker ${process.pid} will exit shortly for the respawn demo.`
      }, null, 2));

      // Demonstration-only route: intentionally terminate this worker.
      setTimeout(() => process.exit(1), 100);
      return;
    }

    res.writeHead(404);
    res.end(JSON.stringify({ error: "Route not found" }, null, 2));
  });

  server.listen(PORT, () => {
    console.log(`Worker ${process.pid} listening on port ${PORT}`);
  });

  process.on("SIGTERM", () => {
    server.close(() => process.exit(0));
  });
}
