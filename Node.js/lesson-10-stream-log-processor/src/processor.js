const fs = require("fs");
const path = require("path");
const { Transform } = require("stream");
const { pipeline } = require("stream/promises");

const inputPath = path.join(__dirname, "..", "input", "app.log");
const outputPath = path.join(__dirname, "..", "output", "filtered.log");
const filterType = (process.argv[2] || "ERROR").toUpperCase();

let totalLines = 0;
let matchedLines = 0;

class LogFilter extends Transform {
  constructor(type) {
    super();
    this.type = type;
    this.pending = "";
  }

  _transform(chunk, encoding, callback) {
    try {
      // Keep an incomplete line until the next chunk arrives.
      this.pending += chunk.toString();

      const lines = this.pending.split(/\r?\n/);
      this.pending = lines.pop(); // last element may be an incomplete line

      for (const line of lines) {
        this.processLine(line);
      }

      callback();
    } catch (error) {
      callback(error);
    }
  }

  processLine(line) {
    totalLines++;

    if (line.includes(`[${this.type}]`)) {
      matchedLines++;
      this.push(line + "\n");
    }
  }

  _flush(callback) {
    try {
      // Process the final line if the file doesn't end with a newline.
      if (this.pending.length > 0) {
        this.processLine(this.pending);
      }
      callback();
    } catch (error) {
      callback(error);
    }
  }
}

async function main() {
  try {
    await pipeline(
      fs.createReadStream(inputPath, { highWaterMark: 16 * 1024 }),
      new LogFilter(filterType),
      fs.createWriteStream(outputPath)
    );

    console.log("Log processing completed successfully.");
    console.log(`Filter: ${filterType}`);
    console.log(`Lines scanned: ${totalLines}`);
    console.log(`Matching lines: ${matchedLines}`);
    console.log(`Output: ${outputPath}`);
  } catch (error) {
    console.error("Log processing failed:", error.message);
    process.exitCode = 1;
  }
}

main();
