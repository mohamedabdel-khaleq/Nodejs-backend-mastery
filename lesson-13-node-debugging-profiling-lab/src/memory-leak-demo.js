// Intentional memory-retention demo. Stop with Ctrl+C after observing it briefly.
const retainedItems = [];

function retainMoreData() {
  // Each batch adds many objects and keeps them referenced in this array.
  const batch = Array.from({ length: 20_000 }, (_, index) => ({
    id: index,
    payload: "memory-demo-data-".repeat(20)
  }));

  retainedItems.push(batch); // TODO: this retained reference causes growth
  const memory = process.memoryUsage();

  console.log({
    retainedBatches: retainedItems.length,
    heapUsedMB: (memory.heapUsed / 1024 / 1024).toFixed(2),
    rssMB: (memory.rss / 1024 / 1024).toFixed(2)
  });
}

setInterval(retainMoreData, 1000);
