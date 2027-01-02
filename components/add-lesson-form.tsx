"use client";

import { useActionState, useEffect, useState } from "react";
import { addLesson, type FormState } from "@/app/actions/admin";
import { YEAR_LEVELS } from "@/lib/tutor-types";
import { addDays } from "@/lib/week";

const initialState: FormState = {};

export function AddLessonForm({
  today,
  tutors,
}: {
  today: string;
  tutors: { id: string; name: string }[];
}) {
  const [state, action, pending] = useActionState(addLesson, initialState);
  const [repeat, setRepeat] = useState("once");
  const defaultUntil = addDays(today, 7 * 9);

  useEffect(() => {
    if (state.success) {
      setRepeat("once");
    }
  }, [state.success]);

  return (
    <form action={action}>
      <h2>Add a lesson</h2>
      <p className="description">
        Put a one-off session or a weekly series on the calendar. The assigned
        tutor can then confirm each lesson.
      </p>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="tutorId">Tutor</label>
          <select id="tutorId" name="tutorId" required defaultValue="">
            <option value="" disabled>
              Select tutor
            </option>
            {tutors.map((tutor) => (
              <option key={tutor.id} value={tutor.id}>
                {tutor.name}
              </option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="studentName">Student’s first name</label>
          <input
            id="studentName"
            name="studentName"
            type="text"
            autoComplete="off"
            required
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="year">Year level</label>
          <select id="year" name="year" required defaultValue="">
            <option value="" disabled>
              Select year
            </option>
            {YEAR_LEVELS.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="lessonDate">Lesson date</label>
          <input
            id="lessonDate"
            name="lessonDate"
            type="date"
            defaultValue={today}
            required
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="startTime">Start time</label>
          <input id="startTime" name="startTime" type="time" required />
        </div>
        <div className="form-group">
          <label htmlFor="durationMinutes">Length</label>
          <select
            id="durationMinutes"
            name="durationMinutes"
            defaultValue="60"
            required
          >
            <option value="45">45 minutes</option>
            <option value="60">60 minutes</option>
            <option value="90">90 minutes</option>
            <option value="120">120 minutes</option>
          </select>
        </div>
      </div>

      <fieldset className="form-group choice-group">
        <legend>Session type</legend>
        <div className="choice-row">
          <label className="choice">
            <input type="radio" name="sessionType" value="Online" required />
            <span>Online</span>
          </label>
          <label className="choice">
            <input type="radio" name="sessionType" value="In person" required />
            <span>In person</span>
          </label>
        </div>
      </fieldset>

      <div className="form-group">
        <label htmlFor="suburb">
          Suburb <span className="optional">(optional)</span>
        </label>
        <input
          id="suburb"
          name="suburb"
          type="text"
          placeholder="e.g. Lindfield"
          autoComplete="address-level2"
        />
      </div>

      <fieldset className="form-group choice-group">
        <legend>Repeat</legend>
        <div className="choice-row">
          <label className="choice">
            <input
              type="radio"
              name="repeat"
              value="once"
              checked={repeat === "once"}
              onChange={() => setRepeat("once")}
              required
            />
            <span>One-off</span>
          </label>
          <label className="choice">
            <input
              type="radio"
              name="repeat"
              value="weekly"
              checked={repeat === "weekly"}
              onChange={() => setRepeat("weekly")}
            />
            <span>Weekly</span>
          </label>
        </div>
      </fieldset>

      {repeat === "weekly" ? (
        <div className="form-group">
          <label htmlFor="repeatUntil">Repeat until</label>
          <input
            id="repeatUntil"
            name="repeatUntil"
            type="date"
            defaultValue={defaultUntil}
            required
          />
        </div>
      ) : null}

      {state.message ? <p className="plan-note">{state.message}</p> : null}
      {state.success ? <p className="plan-note">{state.success}</p> : null}

      <button type="submit" disabled={pending}>
        {pending ? "Saving…" : "Add lesson"}
      </button>
    </form>
  );
}
