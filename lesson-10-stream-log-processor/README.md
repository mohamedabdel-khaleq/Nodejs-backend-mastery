# Node.js Stream Log Processor

A small practical project demonstrating Node.js streams, Transform streams, `pipeline()`, chunk-safe line parsing, and error handling.

## Features

- Reads a log file with `fs.createReadStream()` (does not load the entire file into memory).
- Uses a custom `Transform` stream to filter log lines.
- Correctly handles lines split across multiple chunks.
- Uses `pipeline()` from `stream/promises` to manage stream flow and errors.
- Writes matching lines to an output file.
- Reports total lines scanned and matching lines.
- Supports filtering by log level from the command line.

## Project structure

```text
stream-log-processor/
├── input/
│   └── app.log
├── output/
│   └── filtered.log
├── src/
│   └── processor.js
├── package.json
└── README.md
```

## Requirements

Node.js 16+ (recommended: a current LTS version).

## Run

Default filter is `ERROR`:

```bash
node src/processor.js
```

Filter other levels:

```bash
node src/processor.js WARNING
node src/processor.js INFO
```

The matching lines are written to `output/filtered.log`.

## Concepts demonstrated

- Readable stream: `fs.createReadStream()`
- Transform stream: custom `LogFilter`
- Writable stream: `fs.createWriteStream()`
- Backpressure: managed through `pipeline()`
- Chunk boundaries: incomplete lines are retained in `pending` until a complete line is available
- `_flush()`: processes the final line if the input does not end with a newline
- Error handling: errors from the pipeline are caught in `main()`

## Sample output

With the supplied sample log and the default `ERROR` filter:

```text
Log processing completed successfully.
Filter: ERROR
Lines scanned: 9
Matching lines: 4
```

The output file contains the four `[ERROR]` lines.

## Note

The filter checks for the selected level marker, such as `[ERROR]`, in each line. This is a learning project, not a production log-ingestion service.
