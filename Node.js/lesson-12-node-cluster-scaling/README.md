# Node.js Cluster Scaling Demo

A small HTTP server demonstrating the Node.js `cluster` module and multi-process scaling.

## Features

- Primary process forks workers based on the CPU count (`os.cpus().length`).
- Workers share the same listening port.
- `/` — greeting with the worker PID.
- `/worker` — worker PID, start time, and uptime.
- `/health` — health status and timestamp.
- `/crash` — **demo-only** endpoint that intentionally exits the current worker so the Primary can respawn it.
- Primary process listens for worker exits and starts a replacement.

## Requirements

Node.js 16+ (current LTS recommended).

## Run

```bash
node src/cluster-server.js
```

By default, the server listens on port 3000. To use a different port:

```bash
PORT=4000 node src/cluster-server.js
```

PowerShell:

```powershell
$env:PORT=4000
node src/cluster-server.js
```

## Test endpoints

Open these in a browser or call them with curl/Postman:

- `http://localhost:3000/`
- `http://localhost:3000/worker`
- `http://localhost:3000/health`
- `http://localhost:3000/crash` — intentionally crashes the responding worker for demonstration; Primary should log its exit and start a replacement.

Refresh `/worker` repeatedly to observe different worker PIDs (distribution may vary by OS and connection behavior).

## Concepts

- Primary process vs worker processes
- `cluster.isPrimary` / worker execution
- `cluster.fork()`
- `process.pid`
- Worker `online` and `exit` events
- Simple worker respawn
- Multi-process HTTP server sharing a port

## Production caveats

This is a learning demo. A production setup should consider:
- Crash-loop prevention and restart backoff
- Graceful shutdown of all workers
- Worker readiness/health checks
- Centralized session storage (e.g., Redis) instead of process-local sessions
- Observability, logs, and deployment orchestration
- Cluster vs containers/process managers such as PM2

The `/crash` route is intentionally unsafe and should be removed or protected before deployment.
