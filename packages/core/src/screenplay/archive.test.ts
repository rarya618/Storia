import { describe, expect, it } from "vitest";
import { scriptArchive } from "./archive";

describe("scriptArchive", () => {
  const folders = [{id: "f", name: "Features"}];
  const projects = [{id: "p1", name: "Paper Boats", folderId: "f"}, {id: "p2", name: "Shorts"}, {id: "p3", name: "Gone", folderId: "missing"}];

  it("lays out folders, projects and drafts, numbering drafts with the same name", () => {
    const files = scriptArchive(folders, projects, [
      {name: "First draft", projectId: "p1", content: [{id: "a", type: "heading", text: "INT. HOUSE - DAY"}]},
      {name: "First draft", projectId: "p1", content: []},
      {name: "Bus Stop", projectId: "p2"},
      {name: "Lost", projectId: "p3"},
      {name: "Stray"},
    ], "Sam Lee");
    expect(files.map(file => file.name)).toEqual([
      "Features/Paper Boats/First draft.fountain",
      "Features/Paper Boats/First draft 2.fountain",
      "Shorts/Bus Stop.fountain",
      "Gone/Lost.fountain",
      "No project/Stray.fountain",
    ]);
  });

  it("writes each draft as Fountain with its title and the author", () => {
    const [file] = scriptArchive([], [{id: "p", name: "P"}], [{name: "Draft", projectId: "p", content: [{id: "a", type: "heading", text: "INT. HOUSE - DAY"}]}], "Sam Lee");
    expect(file.data).toBe("Title: Draft\nAuthor: Sam Lee\n\nINT. HOUSE - DAY\n");
  });
});
