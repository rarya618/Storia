import { useEffect, useRef, useState } from "react";

import { useTitle } from "../misc/title";
import { User } from "@storia/core/datatypes/User";
import { getUser } from "../firebase/database";
import { useModal } from "../misc/modal";
import { onUserChange, rememberUser, seenUser } from "../misc/seen";
import StrokeIcon from "../components/screenplay/StrokeIcon";
import AccountSection from "../components/settings/AccountSection";
import ScriptSection from "../components/settings/ScriptSection";
import DataSection from "../components/settings/DataSection";
import { authorFor } from "@storia/core/datatypes/Settings";
import { useSettings } from "../misc/settings";
import "../screenplay/world.css";

// settings: a native modal <dialog> like the create dialog, holding the
// account and what the writer has chosen for their scripts
const SettingsView = ({toggleSettings}: {toggleSettings: () => void}) => {
  useTitle("Settings");

  const userId = sessionStorage.getItem('User ID') ?? "";
  const [user, setUser] = useState<User | undefined>(seenUser);
  // undefined while loading; then whether the profile arrived
  const [loaded, setLoaded] = useState<"ok" | "failed" | undefined>(() => seenUser() ? "ok" : undefined);
  const dialogRef = useRef<HTMLDialogElement>(null);
  useModal(dialogRef, toggleSettings);
  const {settings, loaded: settingsLoaded} = useSettings();

  useEffect(() => onUserChange(setUser), []);
  const accountName = user ? [user.firstName, user.lastName].filter(Boolean).join(" ") : undefined;

  useEffect(() => {
    if (!userId) { setLoaded("failed"); return; }
    getUser(userId)
      .then(found => { if (found) rememberUser(found); setLoaded(found ? "ok" : "failed"); })
      .catch(() => setLoaded("failed"));
  }, [userId]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="settings-title"
      className="sw sw-rev sw-float sw-dialog m-auto max-h-[calc(100dvh-32px)] w-[calc(100%-32px)] max-w-[480px] rounded-[12px] p-0"
      onMouseDown={(event) => { if (event.target === event.currentTarget) toggleSettings(); }}
    >
      <div className="px-6 pb-6 pt-4">
        <div className="mb-3 flex items-center">
          <h2 id="settings-title" className="flex-1 text-lg font-bold">Settings</h2>
          <button type="button" className="sw-icon -mr-2" onClick={toggleSettings} aria-label="Close settings" title="Close" autoFocus>
            <StrokeIcon name="close" size={16} />
          </button>
        </div>

        <div className="flex flex-col gap-6">
          <AccountSection user={user} loaded={loaded} />
          <ScriptSection settings={settings} loaded={settingsLoaded} accountName={accountName} />
          <DataSection author={authorFor(settings, accountName)} />
        </div>
      </div>
    </dialog>
  )
};

export default SettingsView;
