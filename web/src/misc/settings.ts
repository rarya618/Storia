import { useEffect, useState } from "react";
import { onValue } from "firebase/database";

import { DEFAULT_SETTINGS, Settings, readSettings } from "@storia/core/datatypes/Settings";
import { getSettingsRef } from "../firebase/database";
import { rememberSettings, seenSettings } from "./seen";
import { logError } from "./monitoring";

// the writer's settings, live: starting from what this tab last saw, then kept
// up to date, so a change in Settings reaches an open editor's Export at once.
// loaded is undefined until the first copy arrives, then whether it did
export const useSettings = () => {
  const userId = sessionStorage.getItem("User ID") ?? "";
  const [settings, setSettings] = useState<Settings>(() => seenSettings() ?? DEFAULT_SETTINGS);
  const [loaded, setLoaded] = useState<"ok" | "failed" | undefined>(() => seenSettings() ? "ok" : undefined);

  useEffect(() => {
    if (!userId) { setLoaded("failed"); return; }
    return onValue(getSettingsRef(userId), snapshot => {
      const read = readSettings(snapshot.val());
      rememberSettings(read);
      setSettings(read);
      setLoaded("ok");
    }, error => {
      logError("load settings", error);
      setLoaded("failed");
    });
  }, [userId]);

  return {settings, loaded};
};
