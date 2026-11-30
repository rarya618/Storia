import { FormEvent, useEffect, useRef, useState } from "react";

import { toMessage } from "@storia/core/misc/errors";
import { useModal } from "../../misc/modal";
import { FieldError } from "../../misc/forms";
import { countEverything, deleteAccount } from "../../misc/account";
import { logError } from "../../misc/monitoring";

const plural = (count: number, one: string, many = one + "s") => count + " " + (count === 1 ? one : many);

// the last step before the account goes: what goes with it, counted, the
// password to prove it's the writer, and a deliberate "Delete account". Cancel
// takes the focus, as every delete's does
const DeleteAccount = ({onCancel}: {onCancel: () => void}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const userId = sessionStorage.getItem("User ID") ?? "";
  const [counts, setCounts] = useState<{folders: number, projects: number, documents: number}>();
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<FieldError | Error>();
  useModal(dialogRef, onCancel);

  useEffect(() => {
    let cancelled = false;
    countEverything(userId).then(found => { if (!cancelled) setCounts(found); }).catch(() => {});
    return () => { cancelled = true; };
  }, [userId]);

  const confirm = async (event: FormEvent) => {
    event.preventDefault();
    if (deleting) return;
    const password = passwordRef.current?.value ?? "";
    if (!password) {
      setError(new FieldError("current", "Please enter your password"));
      passwordRef.current?.focus();
      return;
    }
    setDeleting(true);
    setError(undefined);
    try {
      await deleteAccount(password);
      window.location.href = "/";
    } catch (failure) {
      if (failure instanceof FieldError) {
        setError(failure);
        passwordRef.current?.focus();
      } else {
        logError("delete account", failure);
        setError(new Error(toMessage(failure)));
      }
      setDeleting(false);
    }
  };

  const what = counts
    ? (counts.documents + counts.projects + counts.folders === 0
      ? "Your account goes, with your settings."
      : "Your account goes, with " + [
        counts.documents ? plural(counts.documents, "script") + " and " + (counts.documents === 1 ? "its" : "their") + " history" : "",
        counts.projects ? plural(counts.projects, "project") + " and " + (counts.projects === 1 ? "its board" : "their boards") : "",
        counts.folders ? plural(counts.folders, "folder") : "",
      ].filter(Boolean).join(", ") + ".")
    : "Your account goes, with every script and its history, every project and its board, and every folder.";

  const passwordInvalid = error instanceof FieldError;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="delete-account-title"
      aria-describedby="delete-account-message"
      className="sw sw-rev sw-float sw-dialog m-auto w-[calc(100%-32px)] max-w-[440px] rounded-[12px] p-0"
      onMouseDown={event => { if (event.target === event.currentTarget) onCancel(); }}
    >
      <form className="px-6 pb-5 pt-5" onSubmit={confirm} onInput={() => error && setError(undefined)} noValidate>
        <h2 id="delete-account-title" className="mb-3 text-lg font-bold">Delete your account?</h2>
        <div id="delete-account-message" className="flex flex-col gap-2 text-base">
          <p aria-live="polite">{what}</p>
          <p>It can't be undone. To keep a copy of your scripts, export them from Settings first.</p>
        </div>
        <label htmlFor="delete-account-password" className="sw-label mb-1.5 mt-4 block">Your password</label>
        <input
          ref={passwordRef}
          id="delete-account-password"
          type="password"
          autoComplete="current-password"
          className="sw-input w-full"
          aria-invalid={passwordInvalid || undefined}
          aria-describedby={error ? "delete-account-error" : undefined}
        />
        {error && <p id="delete-account-error" role="alert" className="mt-3 text-sm text-[color:var(--signal)]">{error.message}</p>}
        <div className="mt-5 flex justify-end gap-2">
          <button type="button" className="sw-button" onClick={onCancel} autoFocus>Cancel</button>
          <button type="submit" className="sw-button sw-button-soft" disabled={deleting}>{deleting ? "Deleting…" : "Delete account"}</button>
        </div>
      </form>
    </dialog>
  );
};

export default DeleteAccount;
