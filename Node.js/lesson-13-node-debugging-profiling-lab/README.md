# Node.js Debugging & Profiling Lab

A small hands-on lab for Lesson 17: Debugging & Profiling.

## Requirements
- Node.js installed (recommended: current LTS)
- VS Code (optional, for graphical debugging)

## Run the demos

```bash
npm start
npm run debug
npm run profile
npm run memory
```

## Lab tasks

### 1. Debug a calculation bug
Open `src/app.js` and set a breakpoint inside `calculateTotal`.
Inspect `price`, `quantity`, and `total`. The intentional bug uses addition instead of multiplication.
Fix it, then confirm the result is correct.

### 2. Measure slow code
The `measureSlowTask` function measures a CPU-heavy loop using `performance.now()`.
Run it and note the duration. Try changing the loop count and compare.

### 3. Observe memory growth
Run `npm run memory`. This demo intentionally retains objects in an array, causing memory usage to rise.
Stop it with Ctrl+C. Then fix the leak by avoiding unnecessary retained references (the demo includes a TODO).

> The memory-leak demo is intentionally resource-heavy. Run briefly and stop with Ctrl+C.

## Debug with VS Code
1. Open this folder in VS Code.
2. Open `src/app.js`.
3. Click beside a line number to create a breakpoint.
4. Press `F5` and choose a Node.js debugging configuration if prompted.
5. Inspect Variables, Watch, Call Stack, and use Step Over / Step Into / Step Out.

## Useful Node commands

```bash
node --inspect src/app.js
node --inspect-brk src/app.js
node --prof src/app.js
node --trace-warnings src/app.js
```

## Write your findings
Record in your own words:
- What was the calculation bug?
- How did the breakpoint help you find it?
- Which task took the most time, and why?
- What evidence showed memory was growing?
- What change stopped unnecessary memory retention?
