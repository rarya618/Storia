// A ZIP archive written in memory, its files stored as they are (no
// compression: scripts are small, and stored entries need nothing beyond the
// language). Names are UTF-8, flagged as such, so a script named "Café" opens
// with its name on every system.

export type ZipFile = {name: string, data: string | Uint8Array};

// a string as UTF-8 bytes (core has no TextEncoder, which is a web API)
export const utf8 = (text: string): Uint8Array => {
  const bytes: number[] = [];
  for (const char of text) {
    const code = char.codePointAt(0)!;
    if (code < 0x80) bytes.push(code);
    else if (code < 0x800) bytes.push(0xc0 | code >> 6, 0x80 | code & 0x3f);
    else if (code < 0x10000) bytes.push(0xe0 | code >> 12, 0x80 | code >> 6 & 0x3f, 0x80 | code & 0x3f);
    else bytes.push(0xf0 | code >> 18, 0x80 | code >> 12 & 0x3f, 0x80 | code >> 6 & 0x3f, 0x80 | code & 0x3f);
  }
  return Uint8Array.from(bytes);
};

const CRC_TABLE = Array.from({length: 256}, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});

export const crc32 = (data: Uint8Array) => {
  let crc = 0xffffffff;
  for (const byte of data) crc = CRC_TABLE[(crc ^ byte) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
};

// the time as MS-DOS keeps it, which is what ZIP records
const dosTime = (date: Date) => ({
  time: date.getHours() << 11 | date.getMinutes() << 5 | Math.floor(date.getSeconds() / 2),
  date: Math.max(0, date.getFullYear() - 1980) << 9 | (date.getMonth() + 1) << 5 | date.getDate(),
});

const UTF8_NAMES = 0x0800;

export const zip = (files: ZipFile[], at = new Date()): Uint8Array => {
  const {time, date} = dosTime(at);
  const local: Uint8Array[] = [];
  const central: Uint8Array[] = [];
  let offset = 0;

  for (const file of files) {
    const name = utf8(file.name);
    const data = typeof file.data === "string" ? utf8(file.data) : file.data;
    const crc = crc32(data);

    const header = new Uint8Array(30 + name.length);
    const h = new DataView(header.buffer);
    h.setUint32(0, 0x04034b50, true);
    h.setUint16(4, 20, true);           // version needed: 2.0
    h.setUint16(6, UTF8_NAMES, true);
    h.setUint16(8, 0, true);            // stored
    h.setUint16(10, time, true);
    h.setUint16(12, date, true);
    h.setUint32(14, crc, true);
    h.setUint32(18, data.length, true);
    h.setUint32(22, data.length, true);
    h.setUint16(26, name.length, true);
    header.set(name, 30);
    local.push(header, data);

    const entry = new Uint8Array(46 + name.length);
    const e = new DataView(entry.buffer);
    e.setUint32(0, 0x02014b50, true);
    e.setUint16(4, 20, true);           // made by
    e.setUint16(6, 20, true);           // version needed
    e.setUint16(8, UTF8_NAMES, true);
    e.setUint16(10, 0, true);
    e.setUint16(12, time, true);
    e.setUint16(14, date, true);
    e.setUint32(16, crc, true);
    e.setUint32(20, data.length, true);
    e.setUint32(24, data.length, true);
    e.setUint16(28, name.length, true);
    e.setUint32(42, offset, true);
    entry.set(name, 46);
    central.push(entry);

    offset += header.length + data.length;
  }

  const centralSize = central.reduce((total, entry) => total + entry.length, 0);
  const end = new Uint8Array(22);
  const v = new DataView(end.buffer);
  v.setUint32(0, 0x06054b50, true);
  v.setUint16(8, files.length, true);
  v.setUint16(10, files.length, true);
  v.setUint32(12, centralSize, true);
  v.setUint32(16, offset, true);

  const parts = [...local, ...central, end];
  const out = new Uint8Array(parts.reduce((total, part) => total + part.length, 0));
  let position = 0;
  for (const part of parts) { out.set(part, position); position += part.length; }
  return out;
};

// a name safe as one part of a path in an archive, on any file system
export const safeName = (name: string, fallback: string) =>
  name.trim().replace(/[\\/:*?"<>|\u0000-\u001f]+/g, " ").replace(/\s+/g, " ").replace(/^\.+/, "").trim().slice(0, 100) || fallback;

// paths made unique by numbering the repeats ("Draft.fountain", "Draft 2.fountain"), ignoring case
export const uniquePaths = (paths: string[]) => {
  const taken = new Set<string>();
  return paths.map(path => {
    const dot = path.lastIndexOf(".");
    const [stem, extension] = dot > path.lastIndexOf("/") ? [path.slice(0, dot), path.slice(dot)] : [path, ""];
    let candidate = path;
    for (let n = 2; taken.has(candidate.toLowerCase()); n++) candidate = stem + " " + n + extension;
    taken.add(candidate.toLowerCase());
    return candidate;
  });
};
