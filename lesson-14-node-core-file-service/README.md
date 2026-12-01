# Node Core File Service — Final Project

Final integration project for Node.js Core. Built with built-in modules only (no Express).

## Run

```bash
npm start
```
Server starts on `http://localhost:3000`. Change port with `PORT=4000` (PowerShell: `$env:PORT=4000`).

## Endpoints

| Method | URL | Purpose |
|---|---|---|
| GET | `/health` | Health status |
| GET | `/api/files` | List saved files and metadata |
| POST | `/api/files/:filename` | Save raw request body as a file (max 10 MB) |
| GET | `/api/files/:filename` | Stream a file to the client |
| DELETE | `/api/files/:filename` | Delete a file |
| GET | `/metrics` | Request counters and memory/uptime information |

## Try it with curl

Health:
```bash
curl http://localhost:3000/health
```

Upload (raw body):
```bash
curl -X POST --data-binary "Hello from Node streams" http://localhost:3000/api/files/hello.txt
```

List:
```bash
curl http://localhost:3000/api/files
```

Download:
```bash
curl -OJ http://localhost:3000/api/files/hello.txt
```

Metrics:
```bash
curl http://localhost:3000/metrics
```

Delete:
```bash
curl -X DELETE http://localhost:3000/api/files/hello.txt
```

## Concepts integrated

- `http.createServer` and request/response handling
- URL parsing and routing
- asynchronous filesystem operations (`fs/promises`)
- streams and `pipeline`
- Transform stream enforcing a 10 MB limit
- structured logging to console and `logs/app.log`
- request timing using `process.hrtime.bigint()`
- memory and process metrics with `process.memoryUsage()`
- graceful shutdown (`SIGINT`, `SIGTERM`)
- filename validation to reject traversal-style paths

## Important
This is a learning project, not a production-ready upload service. Production systems need authentication/authorization, rate limiting, stronger content validation, antivirus/scanning if appropriate, storage quotas, and robust observability.
