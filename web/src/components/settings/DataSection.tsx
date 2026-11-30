import { useState } from "react";

import { toMessage } from "@storia/core/misc/errors";
import { scriptArchive } from "@storia/core/screenplay/archive";
import { zip } from "@storia/core/misc/zip";
import { loadEverything } from "../../firebase/everything";
import { download } from "../../misc/download";
import { logError } from "../../misc/monitoring";
import DeleteAccount from "./DeleteAccount";

const plural = (count: number, one: string, many = one + "s") => count + " " + (count === 1 ? one : many);

// the writer's work as files they keep: every draft as Fountain, in one ZIP
// laid out folder by folder and project by project. Deleting the account sits
// here too, after the way to keep a copy
const DataSection = ({author}: {author?: string}) => {
  const userId = sessionStorage.getItem("User ID") ?? "";
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<string>();
  const [error, setError] = useState<string>();
  const [deleting, setDeleting] = useState(false);

  const exportAll = async () => {
    if (busy) return;
    setBusy(true);
    setStatus(undefined);
    setError(undefined);
    try {
      const {folders, projects, documents, missing} = await loadEverything(userId);
      if (documents.length === 0) {
        setStatus(missing > 0 ? "Your scripts couldn't be read. Check your connection and try again." : "You have no scripts to export yet.");
        return;
      }
      const files = scriptArchive(folders, projects, documents, author);
      const day = new Date().toISOString().slice(0, 10);
      download(new Blob([zip(files) as BlobPart], {type: "application/zip"}), "Storia scripts " + day + ".zip");
      setStatus("Exported " + plural(documents.length, "script") + " from " + plural(projects.length, "project") + "."
        + (missing > 0 ? " " + plural(missing, "script") + " couldn't be read and " + (missing === 1 ? "isn't" : "aren't") + " in it." : ""));
    } catch (failure) {
      logError("export all scripts", failure);
      setError(toMessage(failure));
    } finally {
      setBusy(false);
    }
  };

  return (
    <section aria-labelledby="settings-data">
      <h3 id="settings-data" className="sw-label mb-1">Your scripts</h3>
      <p className="mb-3 text-sm text-[color:var(--muted)]">
        Every draft as a Fountain file, which most screenwriting apps open, in one ZIP arranged by folder and project.
      </p>
      <button type="button" className="sw-button" onClick={exportAll} disabled={busy} aria-busy={busy || undefined}>
        {busy && <span className="sw-spinner shrink-0" style={{width: 16, height: 16}} aria-hidden="true" />}
        {busy ? "Exporting…" : "Export all scripts"}
      </button>
      {error && <p role="alert" className="mt-3 text-sm text-[color:var(--signal)]">{error}</p>}
      <p className="mt-2 text-sm text-[color:var(--muted)]" role="status">{status}</p>

      <div className="mt-4 border-t border-[color:var(--rule)] pt-4">
        <button
          id="settings-delete-action"
          type="button"
          onClick={() => setDeleting(true)}
          className="text-sm font-bold text-[color:var(--ui)] underline decoration-[color:var(--hair-strong)] decoration-2 underline-offset-4 hover:decoration-[color:var(--ui)]"
        >
          Delete account…
        </button>
        <p className="mt-1.5 text-sm text-[color:var(--muted)]">Deletes your account and everything in it, for good.</p>
      </div>
      {deleting && <DeleteAccount onCancel={() => setDeleting(false)} />}
    </section>
  );
};

export default DataSection;
