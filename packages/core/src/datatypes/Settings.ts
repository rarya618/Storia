// What a writer has chosen for their scripts, kept on their account at
// settings/{uid} so it's the same on every browser and the phone. Each field
// is optional in the database; readSettings fills in what's missing.

export type Paper = "letter" | "a4";

export type Settings = {
  // the name on the title page; empty means the account's name
  author: string,
  // a heading's scene number in both margins of the PDF, as a shooting script has
  sceneNumbers: boolean,
  // US Letter or A4. A4 keeps Letter's 54 lines of 60 characters, so the page
  // count and every page break stay the same on either paper
  paper: Paper,
};

export const DEFAULT_SETTINGS: Settings = {author: "", sceneNumbers: false, paper: "letter"};

// the longest author name kept, which also bounds what the rules accept
export const AUTHOR_MAX = 120;

// whatever the database holds (nothing, or a newer build's fields) as settings
export const readSettings = (value: unknown): Settings => {
  const stored = value && typeof value === "object" ? value as Record<string, unknown> : {};
  return {
    author: typeof stored.author === "string" ? stored.author.slice(0, AUTHOR_MAX) : DEFAULT_SETTINGS.author,
    sceneNumbers: typeof stored.sceneNumbers === "boolean" ? stored.sceneNumbers : DEFAULT_SETTINGS.sceneNumbers,
    paper: stored.paper === "a4" ? "a4" : "letter",
  };
};

// the name a title page carries: the one chosen in Settings, or else the account's
export const authorFor = (settings: Settings, accountName?: string) =>
  settings.author.trim() || accountName?.trim() || undefined;
