const { URL } = require("node:url");
const { pipeline } = require("node:stream/promises");
const files = require("./file-service");
const metrics = require("./metrics");

function sendJson(response, statusCode, data) {
  if (response.headersSent) return;
  response.writeHead(statusCode, { "content-type": "application/json; charset=utf-8" });
  response.end(JSON.stringify(data));
}

async function handle(request, response) {
  const url = new URL(request.url, "http://localhost");
  const pathname = url.pathname;

  if (request.method === "GET" && pathname === "/health") {
    return sendJson(response, 200, { status: "ok" });
  }

  if (request.method === "GET" && pathname === "/metrics") {
    return sendJson(response, 200, metrics.snapshot());
  }

  if (request.method === "GET" && pathname === "/api/files") {
    return sendJson(response, 200, { files: await files.listFiles() });
  }

  const match = pathname.match(/^\/api\/files\/([^/]+)$/);
  if (match && request.method === "POST") {
    const name = decodeURIComponent(match[1]);
    const saved = await files.saveFromRequest(name, request);
    return sendJson(response, 201, { message: "File saved", file: saved });
  }

  if (match && request.method === "GET") {
    const name = decodeURIComponent(match[1]);
    const stream = files.createReadStream(name);
    stream.on("error", error => {
      if (!response.headersSent) sendJson(response, error.code === "ENOENT" ? 404 : 400, { error: "File not found or invalid filename" });
      else response.destroy(error);
    });
    response.writeHead(200, {
      "content-type": "application/octet-stream",
      "content-disposition": `attachment; filename="${name.replace(/["\\]/g, "")}"`
    });
    await pipeline(stream, response);
    return;
  }

  if (match && request.method === "DELETE") {
    await files.deleteFile(decodeURIComponent(match[1]));
    return sendJson(response, 200, { message: "File deleted" });
  }

  sendJson(response, 404, { error: "Route not found" });
}

module.exports = { handle };
