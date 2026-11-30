import { get } from "firebase/database";

import { Folder, Project } from "@storia/core/datatypes/Block";
import Document from "@storia/core/datatypes/Document";
import { getDocumentRef, getQueryForSpecificProperty } from "./database";

// all the writer has: their folders, their projects, and every document their
// projects list. A document listed but gone (or not theirs) is left out and
// counted, rather than failing the whole read
export const loadEverything = async (userId: string) => {
  const [folderSnap, projectSnap] = await Promise.all([get(getQueryForSpecificProperty("folders", "owner", userId)), get(getQueryForSpecificProperty("projects", "owner", userId))]);
  const folders = Object.values((folderSnap.val() ?? {}) as Record<string, Folder>);
  const projects = Object.values((projectSnap.val() ?? {}) as Record<string, Project>);

  const listed = projects.flatMap(project => Object.keys(project.documents ?? {}).map(id => ({id, projectId: project.id})));
  const read = await Promise.all(listed.map(async ({id, projectId}): Promise<Document | undefined> => {
    try {
      const doc = (await get(getDocumentRef(id))).val() as Document | null;
      return doc ? {...doc, id, projectId: doc.projectId ?? projectId} : undefined;
    } catch {
      return undefined;
    }
  }));
  const documents = read.filter((doc): doc is Document => doc !== undefined);
  return {folders, projects, documents, missing: listed.length - documents.length};
};
