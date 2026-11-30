import { toFountain } from "./fountain";
import { readBlocks } from "./content";
import { ZipFile, safeName, uniquePaths } from "../misc/zip";

// Every script a writer has, as Fountain files laid out as Storia shows them:
// a folder for each folder that holds projects, a folder for each project,
// and a file for each of its drafts. Projects in no folder sit at the top.

export type ArchiveFolder = {id: string, name: string};
export type ArchiveProject = {id: string, name: string, folderId?: string};
export type ArchiveDocument = {name: string, projectId?: string, content?: unknown};

export const scriptArchive = (
  folders: ArchiveFolder[],
  projects: ArchiveProject[],
  documents: ArchiveDocument[],
  author?: string,
): ZipFile[] => {
  const folderName = new Map(folders.map(folder => [folder.id, safeName(folder.name, "Untitled folder")]));
  const projectPath = new Map(projects.map(project => {
    const inFolder = project.folderId ? folderName.get(project.folderId) : undefined;
    const name = safeName(project.name, "Untitled project");
    return [project.id, inFolder ? inFolder + "/" + name : name];
  }));

  const entries = documents.map(doc => {
    const where = (doc.projectId && projectPath.get(doc.projectId)) || "No project";
    return {
      path: where + "/" + safeName(doc.name, "Untitled") + ".fountain",
      data: toFountain(readBlocks(doc.content), doc.name.trim() || "Untitled", author),
    };
  });
  const paths = uniquePaths(entries.map(entry => entry.path));
  return entries.map((entry, index) => ({name: paths[index], data: entry.data}));
};
