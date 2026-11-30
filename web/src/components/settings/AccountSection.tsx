import { FormEvent, ReactNode, useState } from "react";

import { User } from "@storia/core/datatypes/User";
import { toMessage } from "@storia/core/misc/errors";
import { updatePassword } from "../../firebase/auth";
import { updateUserName } from "../../firebase/database";
import { rememberUser } from "../../misc/seen";
import { FieldError, readForm } from "../../misc/forms";
import { logError } from "../../misc/monitoring";
import { confirmPassword } from "../../misc/account";

// Firebase's own rule for a password; sign-up asks for the same
const MIN_PASSWORD = 8;

// a ruled row of the list: the term, then the value, then what can be done with it
export const Row = ({label, children, action}: {label: string, children: ReactNode, action?: ReactNode}) => (
  <div className="grid grid-cols-[120px_minmax(0,1fr)_auto] items-baseline gap-3 py-2.5">
    <dt className="text-sm text-[color:var(--muted)]">{label}</dt>
    <dd className="break-words text-base">{children}</dd>
    {action ?? <span />}
  </div>
);

// a row's action, an underlined ink word like the signed-out screens' links
export const RowAction = ({id, onClick, label, children}: {id?: string, onClick: () => void, label: string, children: ReactNode}) => (
  <button
    id={id}
    type="button"
    onClick={onClick}
    aria-label={label}
    className="text-sm font-bold text-[color:var(--ui)] underline decoration-[color:var(--hair-strong)] decoration-2 underline-offset-4 hover:decoration-[color:var(--ui)]"
  >
    {children}
  </button>
);

const Input = ({id, label, defaultValue, type = "text", autoComplete, autoFocus, invalid, errorId}: {
  id: string, label: string, defaultValue?: string, type?: string, autoComplete?: string, autoFocus?: boolean, invalid?: boolean, errorId: string,
}) => (
  <div className="min-w-0 flex-1">
    <label htmlFor={"settings-" + id} className="sw-label mb-1.5 block">{label}</label>
    <input
      id={"settings-" + id}
      name={id}
      type={type}
      defaultValue={defaultValue}
      autoComplete={autoComplete}
      autoFocus={autoFocus}
      aria-invalid={invalid || undefined}
      aria-describedby={invalid ? errorId : undefined}
      className="sw-input w-full"
    />
  </div>
);

// a row opened into a small form in place, with its own error, Cancel and an ink Save
const InlineForm = ({id, onSubmit, onCancel, saveLabel, children}: {
  id: string,
  onSubmit: (data: Record<string, string>) => Promise<void>,
  onCancel: () => void,
  saveLabel: string,
  children: (field: string | undefined) => ReactNode,
}) => {
  const [saving, setSaving] = useState(false);
  const [failure, setFailure] = useState<Error>();
  const errorId = id + "-error";

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (saving) return;
    const form = event.currentTarget as HTMLFormElement;
    setSaving(true);
    setFailure(undefined);
    try {
      await onSubmit(readForm(event));
    } catch (caught) {
      const shown = caught instanceof FieldError ? caught : new Error(toMessage(caught));
      if (!(caught instanceof FieldError)) logError("settings " + id, caught);
      setFailure(shown);
      setSaving(false);
      // the field the message is about takes the focus, as the dialogs' do
      if (shown instanceof FieldError) (form.elements.namedItem(shown.field) as HTMLInputElement | null)?.focus();
    }
  };

  const field = failure instanceof FieldError ? failure.field : undefined;
  return (
    <form onSubmit={submit} onInput={() => failure && setFailure(undefined)} noValidate className="py-3">
      <div className="flex flex-col gap-3">{children(field)}</div>
      {failure && <p id={errorId} role="alert" className="mt-3 text-sm text-[color:var(--signal)]">{failure.message}</p>}
      <div className="mt-4 flex justify-end gap-2">
        <button type="button" className="sw-button" onClick={onCancel}>Cancel</button>
        <button type="submit" className="sw-button sw-button-soft" disabled={saving}>{saving ? "Saving…" : saveLabel}</button>
      </div>
    </form>
  );
};

type Editing = "name" | "password" | undefined;

// the account as a ruled list. The name and the password open in place to be
// changed; the email can't be, since the beta's invitation is for that address
const AccountSection = ({user, loaded}: {user?: User, loaded?: "ok" | "failed"}) => {
  const [editing, setEditing] = useState<Editing>();
  const [changed, setChanged] = useState<string>();

  const missing = loaded
    ? <span className="text-[color:var(--muted)]">{loaded === "ok" ? "Not set" : "Couldn't load"}</span>
    : <span className="inline-block h-3.5 w-32 rounded bg-[color:var(--wash)] align-middle" aria-label="Loading" />;

  const open = (which: Editing) => { setEditing(which); setChanged(undefined); };
  // closing a form hands the focus back to the row's action, which comes back in its place
  const close = (which: Editing, message?: string) => {
    setEditing(undefined);
    setChanged(message);
    requestAnimationFrame(() => document.getElementById("settings-" + which + "-action")?.focus());
  };

  const saveName = async (data: Record<string, string>) => {
    if (!user) return;
    const firstName = (data.firstName ?? "").trim();
    const lastName = (data.lastName ?? "").trim();
    if (firstName === "") throw new FieldError("firstName", "Please enter your first name");
    await updateUserName(user.id, {firstName, lastName});
    rememberUser({...user, firstName, lastName});
    close("name", "Your name is changed.");
  };

  const savePassword = async (data: Record<string, string>) => {
    if (!data.current) throw new FieldError("current", "Please enter your current password");
    if ((data.password ?? "").length < MIN_PASSWORD) throw new FieldError("password", `Choose a password of at least ${MIN_PASSWORD} characters`);
    const signedIn = await confirmPassword(data.current);
    await updatePassword(signedIn, data.password);
    close("password", "Your password is changed.");
  };

  const name = user ? [user.firstName, user.lastName].filter(Boolean).join(" ") : "";

  return (
    <section aria-labelledby="settings-account">
      <h3 id="settings-account" className="sw-label mb-1">Account</h3>
      <dl className="divide-y divide-[color:var(--rule)]">
        {editing === "name" && user ? (
          <InlineForm id="name" onSubmit={saveName} onCancel={() => close("name")} saveLabel="Save name">
            {field => (
              <div className="flex flex-col gap-3 min-[420px]:flex-row">
                <Input id="firstName" label="First name" defaultValue={user.firstName} autoComplete="given-name" autoFocus invalid={field === "firstName"} errorId="name-error" />
                <Input id="lastName" label="Last name" defaultValue={user.lastName} autoComplete="family-name" errorId="name-error" />
              </div>
            )}
          </InlineForm>
        ) : (
          <Row label="Name" action={user && <RowAction id="settings-name-action" onClick={() => open("name")} label="Edit your name">Edit</RowAction>}>
            {name || missing}
          </Row>
        )}
        <Row label="Email">{user?.email || missing}</Row>
        {editing === "password" ? (
          <InlineForm id="password" onSubmit={savePassword} onCancel={() => close("password")} saveLabel="Change password">
            {field => (
              <>
                {/* the email, unseen, so a password manager knows which account this is */}
                <input type="email" name="username" autoComplete="username" value={user?.email ?? ""} readOnly hidden />
                <Input id="current" label="Current password" type="password" autoComplete="current-password" autoFocus invalid={field === "current"} errorId="password-error" />
                <Input id="password" label="New password" type="password" autoComplete="new-password" invalid={field === "password"} errorId="password-error" />
              </>
            )}
          </InlineForm>
        ) : (
          <Row label="Password" action={loaded && <RowAction id="settings-password-action" onClick={() => open("password")} label="Change your password">Change</RowAction>}>
            {loaded ? "••••••••" : missing}
          </Row>
        )}
        <Row label="Plan">{user?.plan || missing}</Row>
      </dl>
      <p className="text-sm text-[color:var(--muted)]" role="status">{changed}</p>
    </section>
  );
};

export default AccountSection;
