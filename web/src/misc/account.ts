import { auth } from "../firebase/main";
import { EmailAuthProvider, reauthenticateWithCredential } from "../firebase/auth";
import { FieldError } from "./forms";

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
