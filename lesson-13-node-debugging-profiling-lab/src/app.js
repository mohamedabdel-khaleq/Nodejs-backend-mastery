const { performance } = require("node:perf_hooks");

// Intentional bug for debugging practice:
function calculateTotal(price, quantity) {
  const total = price + quantity; // TODO: breakpoint here; fix the operation
  return total;
}

function measureSlowTask() {
  const start = performance.now();

  // CPU-heavy loop (adjust the number if it runs too long on your PC).
  let result = 0;
  for (let i = 0; i < 30_000_000; i++) {
    result += i % 7;
  }

  const duration = performance.now() - start;
  console.log(`Slow task result: ${result}`);
  console.log(`Execution time: ${duration.toFixed(2)} ms`);
}

console.log("=== Debugging demo ===");
console.log("Expected total: 300");
console.log("Actual total:", calculateTotal(100, 3));

console.log("\n=== Profiling demo ===");
measureSlowTask();
