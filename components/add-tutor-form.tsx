"use client";

import { useActionState } from "react";
import { addTutor, type FormState } from "@/app/actions/admin";
import type { Tutor } from "@/lib/tutor-types";

const initialState: FormState = {};

export function AddTutorForm({ tutors }: { tutors: Tutor[] }) {
  const [state, action, pending] = useActionState(addTutor, initialState);

  return (
    <form action={action}>
      <h2>Add a tutor</h2>
      <p className="description">
        Create a login so a tutor can see and confirm their own lessons.
      </p>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="tutorName">Name</label>
          <input id="tutorName" name="name" type="text" required />
        </div>
        <div className="form-group">
          <label htmlFor="tutorEmail">Email</label>
          <input
            id="tutorEmail"
            name="email"
            type="email"
            autoComplete="off"
            required
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="tutorPassword">Password</label>
        <input
          id="tutorPassword"
          name="password"
          type="password"
          autoComplete="new-password"
          minLength={8}
          required
        />
      </div>

      <div className="form-group">
        <label className="choice">
          <input type="checkbox" name="isAdmin" value="yes" />
          <span>Give this tutor admin permissions</span>
        </label>
      </div>

      {state.message ? <p className="plan-note">{state.message}</p> : null}
      {state.success ? <p className="plan-note">{state.success}</p> : null}

      <button type="submit" disabled={pending}>
        {pending ? "Saving…" : "Add tutor"}
      </button>

      <div className="privacy-content admin-tutor-list">
        <h2>Current tutors</h2>
        <ul>
          {tutors.map((tutor) => (
            <li key={tutor.id}>
              {tutor.name}
              {tutor.email ? ` · ${tutor.email}` : " · no email yet"}
              {tutor.isAdmin ? " · admin" : ""}
            </li>
          ))}
        </ul>
      </div>
    </form>
  );
}
