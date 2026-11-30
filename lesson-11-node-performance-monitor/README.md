# Node.js Performance & Memory Monitor

A practical Node.js demo for Lesson 15: measuring execution time and observing process memory.

## What it demonstrates

- Measures a CPU loop using `performance.now()`.
- Reports `process.memoryUsage()` values:
  - RSS
  - Heap Used
  - Heap Total
  - External
  - ArrayBuffers
- Creates a large array to demonstrate increased memory usage.
- Removes the reference and optionally requests Garbage Collection.
- Monitors memory every 5 seconds for 30 seconds.

## Requirements

Node.js 16+ (current LTS recommended).

## Run

From the project root:

```bash
node src/performance-monitor.js
```

To allow an explicit GC request for learning/testing:

```bash
node --expose-gc src/performance-monitor.js
```

The script ends after 30 seconds. Press `Ctrl+C` to stop early.

## Important notes

- `performance.now()` measures elapsed time; loop duration varies across machines and runtime conditions.
- `largeArray = null` removes this variable's reference, but memory is not guaranteed to be reclaimed immediately.
- `global.gc()` is only available when Node is started with `--expose-gc`. It is a testing tool, not a normal production memory-management strategy.
- RSS is total resident process memory and is not the same as JavaScript heap usage.
- This is an observation/demo tool, not a production monitoring agent.

## Project structure

```text
node-performance-monitor/
├── src/
│   └── performance-monitor.js
├── docs/
│   └── sample-output.txt
├── package.json
└── README.md
```
