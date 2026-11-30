import { describe, expect, it } from "vitest";
import { DEFAULT_SETTINGS, authorFor, readSettings } from "./Settings";

describe("readSettings", () => {
  it("gives the defaults for nothing stored", () => {
    expect(readSettings(null)).toEqual(DEFAULT_SETTINGS);
    expect(readSettings(undefined)).toEqual(DEFAULT_SETTINGS);
    expect(readSettings("nonsense")).toEqual(DEFAULT_SETTINGS);
  });

  it("keeps what's stored and fills in the rest", () => {
    expect(readSettings({paper: "a4"})).toEqual({...DEFAULT_SETTINGS, paper: "a4"});
    expect(readSettings({author: "Sam Lee", sceneNumbers: true})).toEqual({author: "Sam Lee", sceneNumbers: true, paper: "letter"});
  });

  it("reads a value of the wrong kind, or a paper it doesn't know, as the default", () => {
    expect(readSettings({author: 4, sceneNumbers: "yes", paper: "legal"})).toEqual(DEFAULT_SETTINGS);
  });

  it("ignores fields it doesn't know, which a newer build may have written", () => {
    expect(readSettings({paper: "a4", fontSize: 14})).toEqual({...DEFAULT_SETTINGS, paper: "a4"});
  });
});

describe("authorFor", () => {
  it("takes the chosen name over the account's", () => {
    expect(authorFor({...DEFAULT_SETTINGS, author: "S. J. Lee"}, "Sam Lee")).toBe("S. J. Lee");
  });

  it("falls back to the account's name, and to none", () => {
    expect(authorFor({...DEFAULT_SETTINGS, author: "  "}, "Sam Lee")).toBe("Sam Lee");
    expect(authorFor(DEFAULT_SETTINGS, " ")).toBeUndefined();
    expect(authorFor(DEFAULT_SETTINGS)).toBeUndefined();
  });
});
