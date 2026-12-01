const fs = require("node:fs");
const fsp = require("node:fs/promises");
const path = require("node:path");
const { pipeline } = require("node:stream/promises");
const { Transform } = require("node:stream");

const storageDir = path.join(__dirname, "..", "storage");
const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB
fsp.mkdir(storageDir, { recursive: true }).catch(() => {});

function safeFilename(name) {
  // Accept simple filenames only. Prevent traversal and hidden path segments.
  if (!name || name !== path.basename(name) || name.includes("..") ||
      !/^[a-zA-Z0-9._-]+$/.test(name)) {
    const error = new Error("Invalid filename");
    error.statusCode = 400;
    throw error;
  }
  return name;
}

function filePath(name) {
  return path.join(storageDir, safeFilename(name));
}

async function listFiles() {
  const names = await fsp.readdir(storageDir);
  const items = await Promise.all(names.map(async name => {
    const stat = await fsp.stat(filePath(name));
    return { name, sizeBytes: stat.size, modifiedAt: stat.mtime.toISOString() };
  }));
  return items;
}

async function saveFromRequest(name, request) {
  const target = filePath(name);
  let total = 0;
  const limiter = new Transform({
    transform(chunk, encoding, callback) {
      total += chunk.length;
      if (total > MAX_FILE_SIZE) {
        const error = new Error("File exceeds 10 MB limit");
        error.statusCode = 413;
        callback(error);
        return;
      }
      callback(null, chunk);
    }
  });

  try {
    await pipeline(request, limiter, fs.createWriteStream(target, { flags: "wx" }));
    return { name, sizeBytes: total };
  } catch (error) {
    await fsp.rm(target, { force: true }).catch(() => {});
    throw error;
  }
}

function createReadStream(name) {
  return fs.createReadStream(filePath(name));
}

async function deleteFile(name) {
  await fsp.unlink(filePath(name));
}

module.exports = { listFiles, saveFromRequest, createReadStream, deleteFile };
