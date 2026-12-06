// The World in One Day — Saturday, 5 December 2026.
//
// Entry program (Node 22, standard library only). The front page was
// rendered in advance to entry.png beside this file; this program only
// moves those bytes to /output/entry.png. No network, no randomness,
// no clock: the same input always produces the same output file.
//
// Before copying it proves the picture is a whole PNG: correct magic
// bytes, an IHDR header giving 1024x1024 or less, every chunk's CRC-32
// intact, an IEND trailer at the end, and a total size at or under
// 1 MiB. If any of that fails the program exits non-zero instead of
// writing a broken entry.
//
// Local check:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LIMIT_BYTES = 1048576;
const LIMIT_SIDE = 1024;
const PNG_MAGIC = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

// CRC-32 (IEEE, reflected) table, built once at startup.
const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n += 1) {
    let c = n;
    for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(buf: Buffer, start: number, end: number): number {
  let c = 0xffffffff;
  for (let i = start; i < end; i += 1) {
    c = CRC_TABLE[(c ^ buf[i]!) & 0xff]! ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function die(msg: string): never {
  console.error(`entry: ${msg}`);
  process.exit(1);
}

// Walk every PNG chunk in order, checking lengths, CRCs and the IEND
// trailer, and return the IHDR dimensions. Dies on the first flaw found,
// so a truncated or corrupted picture never reaches /output.
function inspectPng(bytes: Buffer): { width: number; height: number } {
  if (bytes.length < 8 || !PNG_MAGIC.every((v, i) => bytes[i] === v)) {
    die("entry.png does not start with the PNG magic bytes");
  }
  let at = 8;
  let width = 0;
  let height = 0;
  let sawIend = false;
  while (at + 12 <= bytes.length) {
    const len = bytes.readUInt32BE(at);
    const type = bytes.toString("ascii", at + 4, at + 8);
    if (at + 12 + len > bytes.length) die(`PNG chunk ${type} runs past the end of the file`);
    const stored = bytes.readUInt32BE(at + 8 + len);
    const actual = crc32(bytes, at + 4, at + 8 + len);
    if (stored !== actual) die(`PNG chunk ${type} has a bad CRC`);
    if (type === "IHDR") {
      if (len !== 13) die("IHDR chunk is not 13 bytes");
      width = bytes.readUInt32BE(at + 8);
      height = bytes.readUInt32BE(at + 12);
    }
    at += 12 + len;
    if (type === "IEND") {
      sawIend = true;
      break;
    }
  }
  if (!sawIend) die("entry.png has no IEND trailer chunk");
  if (at !== bytes.length) die("entry.png has bytes after its IEND chunk");
  if (width === 0 || height === 0) die("entry.png has no IHDR dimensions");
  return { width, height };
}

const here = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(join(here, "entry.png"));
if (source.length === 0) die("entry.png is empty");
if (source.length > LIMIT_BYTES) {
  die(`entry.png is ${source.length} bytes, over the 1 MiB limit`);
}
const dims = inspectPng(source);
if (dims.width > LIMIT_SIDE || dims.height > LIMIT_SIDE) {
  die(`entry.png is ${dims.width}x${dims.height}, over the 1024x1024 limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.png");
writeFileSync(target, source);

const again = readFileSync(target);
const hash = (b: Buffer) => createHash("sha256").update(b).digest("hex");
if (hash(source) !== hash(again)) die("output bytes differ from entry.png");
console.log(
  `wrote ${target} — ${dims.width}x${dims.height}, ${source.length} bytes, sha256 ${hash(source).slice(0, 16)}…`,
);
