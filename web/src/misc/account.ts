import { ref, update } from "firebase/database";
import { deleteDoc, doc } from "firebase/firestore";

import { auth, db, rtdb } from "../firebase/main";
import { EmailAuthProvider, deleteUser, reauthenticateWithCredential, signOut } from "../firebase/auth";
import { loadEverything } from "../firebase/everything";
import { FieldError } from "./forms";
import { markSignedIn } from "./session";

// the signed-in user, proved again with their password: Firebase asks for a
// recent sign-in before a password change or an account's deletion
export const confirmPassword = async (password: string) => {
  const user = auth.currentUser;
  if (!user?.email) throw new Error("You're signed out. Log in again, then try once more.");
  try {
    await reauthenticateWithCredential(user, EmailAuthProvider.credential(user.email, password));
  } catch (error) {
    const code = (error as {code?: string}).code;
    if (code === "auth/invalid-credential" || code === "auth/wrong-password")
      throw new FieldError("current", "That isn't your password. Check it and try again.");
    throw error;
  }
  return user;
};

// what deleting the account takes away, for the confirmation to state
export const countEverything = async (userId: string) => {
  const {folders, projects, documents} = await loadEverything(userId);
  return {folders: folders.length, projects: projects.length, documents: documents.length};
};

// the account and everything in it, for good: proved with the password first,
// then every folder, project, board, document and its history, and the
// settings, in one update so none is left half gone; then the profile, then
// the sign-in itself. Each step can be tried again if a later one fails: the
// account is only deleted once nothing of it is left. The beta's invitation for
// the email stays, since no client can write that list
export const deleteAccount = async (password: string) => {
  const user = await confirmPassword(password);
  const userId = user.uid;

  const {folders, projects} = await loadEverything(userId);
  const changes: Record<string, null> = {["settings/" + userId]: null};
  for (const folder of folders) changes["folders/" + folder.id] = null;
  for (const project of projects) {
    changes["projects/" + project.id] = null;
    changes["boards/" + project.id] = null;
    for (const docId of Object.keys(project.documents ?? {})) {
      changes["documents/" + docId] = null;
      changes["history/" + docId] = null;
    }
  }
  await update(ref(rtdb), changes);
  await deleteDoc(doc(db, "users", userId));
  await deleteUser(user);

  await signOut(auth).catch(() => {});
  sessionStorage.clear();
  markSignedIn(false);
};
