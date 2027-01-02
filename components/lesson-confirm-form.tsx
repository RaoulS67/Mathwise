"use client";

import { useActionState, useState } from "react";
import {
  submitLessonConfirmation,
  type FormState,
} from "@/app/actions/admin";
import type { Lesson } from "@/lib/lesson-types";

const initialState: FormState = {};

export function LessonConfirmForm({ lesson }: { lesson: Lesson }) {
  const [state, action, pending] = useActionState(
    submitLessonConfirmation,
    initialState,
  );
  const [status, setStatus] = useState(
    lesson.status === "scheduled" ? "happened" : lesson.status,
  );

  return (
    <form action={action}>
      <h2>Confirm lesson</h2>
      <p className="description">
        {lesson.studentName} ({lesson.year}) · {lesson.lessonDate}{" "}
        {lesson.startTime} · {lesson.tutorName}
      </p>
      <input type="hidden" name="lessonId" value={lesson.id} />

      <fieldset className="form-group choice-group">
        <legend>Did the lesson happen?</legend>
        <div className="choice-row">
          <label className="choice">
            <input
              type="radio"
              name="status"
              value="happened"
              checked={status === "happened"}
              onChange={() => setStatus("happened")}
              required
            />
            <span>Yes, it happened</span>
          </label>
          <label className="choice">
            <input
              type="radio"
              name="status"
              value="cancelled"
              checked={status === "cancelled"}
              onChange={() => setStatus("cancelled")}
            />
            <span>Cancelled</span>
          </label>
          <label className="choice">
            <input
              type="radio"
              name="status"
              value="no-show"
              checked={status === "no-show"}
              onChange={() => setStatus("no-show")}
            />
            <span>Student did not attend</span>
          </label>
        </div>
      </fieldset>

      {status === "happened" ? (
        <div className="form-group">
          <label className="choice">
            <input
              type="checkbox"
              name="confirmed"
              value="yes"
              required
              defaultChecked={lesson.status === "happened"}
            />
            <span>I confirm this lesson took place</span>
          </label>
        </div>
      ) : null}

      <div className="form-group">
        <label htmlFor="topics">
          Topics covered <span className="optional">(optional)</span>
        </label>
        <textarea
          id="topics"
          name="topics"
          rows={3}
          defaultValue={lesson.topics}
        ></textarea>
      </div>

      <div className="form-group">
        <label htmlFor="homework">
          Homework set <span className="optional">(optional)</span>
        </label>
        <textarea
          id="homework"
          name="homework"
          rows={3}
          defaultValue={lesson.homework}
        ></textarea>
      </div>

      <div className="form-group">
        <label htmlFor="progress">
          How the student went <span className="optional">(optional)</span>
        </label>
        <textarea
          id="progress"
          name="progress"
          rows={3}
          defaultValue={lesson.progress}
        ></textarea>
      </div>

      <div className="form-group">
        <label htmlFor="notes">
          Anything MathWise should know{" "}
          <span className="optional">(optional)</span>
        </label>
        <textarea
          id="notes"
          name="notes"
          rows={4}
          defaultValue={lesson.notes}
          placeholder="Parent follow-up, timing issues, resources needed, etc."
        ></textarea>
      </div>

      <div className="form-group">
        <label className="choice">
          <input
            type="checkbox"
            name="followUp"
            value="yes"
            defaultChecked={lesson.followUp}
          />
          <span>Please follow up with the parent</span>
        </label>
      </div>

      {state.message ? <p className="plan-note">{state.message}</p> : null}
      {state.success ? <p className="plan-note">{state.success}</p> : null}

      <button type="submit" disabled={pending}>
        {pending ? "Saving…" : "Save confirmation"}
      </button>
    </form>
  );
}
