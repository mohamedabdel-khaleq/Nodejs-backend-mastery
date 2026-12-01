const http = require("node:http");
const routes = require("./routes");
const logger = require("./logger");
const metrics = require("./metrics");

const PORT = Number(process.env.PORT) || 3000;

const server = http.createServer(async (request, response) => {
  const start = process.hrtime.bigint();
  metrics.recordRequest();

  try {
    await routes.handle(request, response);
  } catch (error) {
    metrics.recordError();
    logger.error("Request failed", {
      method: request.method,
      url: request.url,
      error: error.message
    });

    if (!response.headersSent) {
      const status = error.statusCode || (error.code === "ENOENT" ? 404 : 500);
      response.writeHead(status, { "content-type": "application/json; charset=utf-8" });
      response.end(JSON.stringify({ error: status === 500 ? "Internal server error" : error.message }));
    } else {
      response.destroy(error);
    }
  } finally {
    const elapsedMs = Number(process.hrtime.bigint() - start) / 1e6;
    logger.info("Request completed", {
      method: request.method,
      url: request.url,
      durationMs: +elapsedMs.toFixed(2)
    });
  }
});

server.listen(PORT, () => {
  logger.info("Server listening", { port: PORT });
});

function shutdown(signal) {
  logger.info("Shutdown started", { signal });
  server.close(async () => {
    await logger.close();
    process.exit(0);
  });
}
process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
