import { KeyboardEvent, useEffect, useRef, useState } from "react";

import { AUTHOR_MAX, Paper, Settings } from "@storia/core/datatypes/Settings";
import { toMessage } from "@storia/core/misc/errors";
import { changeSettings } from "../../firebase/database";
import { logError } from "../../misc/monitoring";

const PAPERS: {id: Paper, label: string}[] = [
  {id: "letter", label: "US Letter"},
  {id: "a4", label: "A4"},
];

type ScriptSectionProps = {
  settings: Settings,
  loaded?: "ok" | "failed",
  // the account's name, which the title page carries when no other is chosen
  accountName?: string,
};

// what the writer's PDFs and Fountain files carry. Each choice is written as
// it's made, as a card's detail rows are; the author when the field is left
const ScriptSection = ({settings, loaded, accountName}: ScriptSectionProps) => {
  const userId = sessionStorage.getItem("User ID") ?? "";
  const [author, setAuthor] = useState(settings.author);
  const [error, setError] = useState<string>();
  const [saved, setSaved] = useState<string>();

  // a copy arriving from elsewhere (another tab) replaces the field's, unless it's being typed in
  const [typing, setTyping] = useState(false);
  useEffect(() => { if (!typing) setAuthor(settings.author); }, [settings.author, typing]);

  // only the latest change speaks, since an earlier write can land after it
  const latest = useRef(0);
  const change = async (next: Partial<Settings>, message: string) => {
    const mine = ++latest.current;
    setError(undefined);
    setSaved(undefined);
    try {
      await changeSettings(userId, next);
      if (mine === latest.current) setSaved(message);
    } catch (failure) {
      logError("change settings", failure);
      if (mine === latest.current) setError(toMessage(failure));
    }
  };

  const saveAuthor = () => {
    setTyping(false);
    const trimmed = author.trim();
    setAuthor(trimmed);
    if (trimmed === settings.author) return;
    change({author: trimmed}, trimmed ? "Title pages will say “Written by " + trimmed + "”." : "Title pages will carry your name.");
  };

  const onAuthorKey = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") { event.preventDefault(); event.currentTarget.blur(); }
  };

  const disabled = loaded !== "ok";

  return (
    <section aria-labelledby="settings-script">
      <h3 id="settings-script" className="sw-label mb-1">Script</h3>
      <p className="mb-3 text-sm text-[color:var(--muted)]">For every script you export, on this computer and your others.</p>
      {loaded === "failed" && <p role="alert" className="mb-3 text-sm text-[color:var(--signal)]">Your script settings couldn't load. Close Settings and try again.</p>}

      <div className="flex flex-col gap-4">
        <div>
          <label htmlFor="settings-author" className="sw-label mb-1.5 block">Title page author</label>
          <input
            id="settings-author"
            className="sw-input w-full"
            value={author}
            maxLength={AUTHOR_MAX}
            placeholder={accountName || "Your name"}
            autoComplete="off"
            disabled={disabled}
            aria-describedby="settings-author-hint"
            onChange={event => { setTyping(true); setAuthor(event.target.value); }}
            onBlur={saveAuthor}
            onKeyDown={onAuthorKey}
          />
          <p id="settings-author-hint" className="mt-1.5 text-sm text-[color:var(--muted)]">
            A pen name or a writing team. Leave it empty to use your name.
          </p>
        </div>

        <div>
          <span id="settings-paper" className="sw-label mb-1.5 block">Paper</span>
          <div className="sw-seg max-w-[240px]" role="radiogroup" aria-labelledby="settings-paper">
            {PAPERS.map(paper => (
              <button
                key={paper.id}
                type="button"
                role="radio"
                aria-checked={settings.paper === paper.id}
                disabled={disabled}
                onClick={() => settings.paper !== paper.id && change({paper: paper.id}, "PDFs will be on " + paper.label + ".")}
              >
                {paper.label}
              </button>
            ))}
          </div>
          <p className="mt-1.5 text-sm text-[color:var(--muted)]">Pages break in the same places on either.</p>
        </div>

        <label className="flex cursor-pointer items-start gap-2.5 text-base">
          <input
            type="checkbox"
            checked={settings.sceneNumbers}
            disabled={disabled}
            onChange={event => change({sceneNumbers: event.target.checked}, event.target.checked ? "PDFs will number their scenes." : "PDFs won't number their scenes.")}
            className="mt-0.5 h-[18px] w-[18px] shrink-0 cursor-pointer accent-[color:var(--ui)] sw-check"
          />
          <span>
            Number scenes in the PDF
            <span className="block text-sm text-[color:var(--muted)]">In both margins beside each scene heading, as a shooting script has.</span>
          </span>
        </label>
      </div>

      {error && <p role="alert" className="mt-3 text-sm text-[color:var(--signal)]">{error}</p>}
      <p className="mt-2 text-sm text-[color:var(--muted)]" role="status">{saved}</p>
    </section>
  );
};

export default ScriptSection;
