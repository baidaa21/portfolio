"use client";

import { useActionState } from "react";
import { login } from "../actions";

export default function LoginForm() {
  const [state, action, pending] = useActionState(login, { error: "" });
  return (
    <form action={action} className="adm-login-form">
      <label>
        <span>Password</span>
        <input name="password" type="password" required autoFocus autoComplete="current-password" />
      </label>
      {state.error && <p className="adm-error" role="alert">{state.error}</p>}
      <button className="adm-btn adm-btn--primary" disabled={pending}>
        {pending ? "Checking…" : "Log in"}
      </button>
    </form>
  );
}
