const { performance } = require("perf_hooks");

const MB = 1024 * 1024;
const formatMB = (bytes) => (bytes / MB).toFixed(2);

function reportMemory(label = "Memory usage") {
  const { rss, heapUsed, heapTotal, external, arrayBuffers } = process.memoryUsage();

  console.log(`\n--- ${label} ---`);
  console.log({
    rss: `${formatMB(rss)} MB`,
    heapUsed: `${formatMB(heapUsed)} MB`,
    heapTotal: `${formatMB(heapTotal)} MB`,
    external: `${formatMB(external)} MB`,
    arrayBuffers: `${formatMB(arrayBuffers)} MB`,
  });
}

function measureLoop() {
  const start = performance.now();

  let total = 0;
  for (let i = 0; i < 50_000_000; i++) {
    total += i;
  }

  const elapsed = performance.now() - start;
  console.log(`\nLoop result: ${total}`);
  console.log(`Loop execution time: ${elapsed.toFixed(2)} ms`);
}

function createLargeArray() {
  console.log("\nCreating a large array...");
  // Store 1 million objects to make heap usage visibly increase.
  return Array.from({ length: 1_000_000 }, (_, i) => ({
    id: i,
    value: `Record-${i}`,
    active: i % 2 === 0,
  }));
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function main() {
  console.log("Node.js Performance & Memory Monitor");
  console.log("Monitoring memory every 5 seconds. Press Ctrl+C to stop.\n");

  reportMemory("Initial memory");

  measureLoop();

  let largeArray = createLargeArray();
  reportMemory("After creating large array");

  // Keep the array referenced briefly so measurements can show the increase.
  await wait(1000);

  console.log("\nReleasing the large array reference...");
  largeArray = null;

  reportMemory("Immediately after removing reference");

  if (typeof global.gc === "function") {
    console.log("Manual GC is available; requesting garbage collection...");
    global.gc();
    reportMemory("After requesting GC");
  } else {
    console.log(
      "GC is not exposed. Run with `node --expose-gc src/performance-monitor.js` to observe a GC request."
    );
  }

  console.log("\nStarting 5-second memory monitoring. Press Ctrl+C to exit.");
  reportMemory("Monitoring started");

  const interval = setInterval(() => {
    reportMemory("5-second memory report");
  }, 5000);

  // Stop monitoring after 30 seconds for this demo.
  setTimeout(() => {
    clearInterval(interval);
    console.log("\nMonitoring finished.");
  }, 30000);
}

main().catch((error) => {
  console.error("Monitor failed:", error);
  process.exitCode = 1;
});
