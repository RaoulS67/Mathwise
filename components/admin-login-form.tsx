"use client";

import { useActionState } from "react";
import { loginTutor, type LoginState } from "@/app/actions/admin";

const initialState: LoginState = {};

export function AdminLoginForm() {
  const [state, action, pending] = useActionState(loginTutor, initialState);

  return (
    <form action={action}>
      <h1>Tutor login</h1>
      <p className="description">
        Sign in with your email to see your lessons and confirm them after they
        finish.
      </p>

      <div className="form-group">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="username"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="password">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
        />
      </div>

      {state.message ? <p className="plan-note">{state.message}</p> : null}

      <button type="submit" disabled={pending}>
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
