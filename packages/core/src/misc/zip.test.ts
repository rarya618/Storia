import { describe, expect, it } from "vitest";
import { crc32, safeName, uniquePaths, utf8, zip } from "./zip";

const view = (bytes: Uint8Array) => new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);

describe("utf8", () => {
  it("encodes one to four bytes a character", () => {
    expect([...utf8("aé€😀")]).toEqual([0x61, 0xc3, 0xa9, 0xe2, 0x82, 0xac, 0xf0, 0x9f, 0x98, 0x80]);
  });
});

describe("crc32", () => {
  it("matches the standard check value", () => {
    expect(crc32(utf8("123456789"))).toBe(0xcbf43926);
  });
});

describe("zip", () => {
  it("writes each file's header, its bytes, then the directory", () => {
    const bytes = zip([{name: "a.txt", data: "hello"}, {name: "Café/b.txt", data: "hi"}], new Date(2026, 10, 30, 12, 0, 0));
    const v = view(bytes);
    expect(v.getUint32(0, true)).toBe(0x04034b50);
    expect(v.getUint32(14, true)).toBe(crc32(utf8("hello")));
    // the end record counts both entries and points at the directory
    const end = bytes.length - 22;
    expect(v.getUint32(end, true)).toBe(0x06054b50);
    expect(v.getUint16(end + 10, true)).toBe(2);
    expect(v.getUint32(v.getUint32(end + 16, true), true)).toBe(0x02014b50);
  });

  it("makes an empty archive of just the end record", () => {
    expect(zip([]).length).toBe(22);
  });
});

describe("safeName", () => {
  it("takes out what file systems refuse", () => {
    expect(safeName('  Act 1: "The/End"? ', "x")).toBe("Act 1 The End");
    expect(safeName("...hidden", "x")).toBe("hidden");
    expect(safeName(" / ", "Untitled")).toBe("Untitled");
  });
});

describe("uniquePaths", () => {
  it("numbers repeats, ignoring case, and keeps the extension", () => {
    expect(uniquePaths(["A/Draft.fountain", "A/draft.fountain", "A/Draft.fountain", "B/Draft.fountain"]))
      .toEqual(["A/Draft.fountain", "A/draft 2.fountain", "A/Draft 3.fountain", "B/Draft.fountain"]);
  });
});
