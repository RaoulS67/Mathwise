"use client";

import { useActionState } from "react";
import { removeLesson, type FormState } from "@/app/actions/admin";
import type { Lesson } from "@/lib/lesson-types";

const initialState: FormState = {};

export function LessonDeleteForm({
  lesson,
  laterCount,
}: {
  lesson: Lesson;
  laterCount: number;
}) {
  const [state, action, pending] = useActionState(removeLesson, initialState);

  return (
    <form action={action} className="admin-delete-form">
      <h2>Delete lesson</h2>
      <p className="description">
        Remove {lesson.studentName} on {lesson.lessonDate} at {lesson.startTime}{" "}
        from the calendar.
      </p>
      <input type="hidden" name="lessonId" value={lesson.id} />

      {laterCount > 0 ? (
        <fieldset className="form-group choice-group">
          <legend>What should be deleted?</legend>
          <div className="choice-row">
            <label className="choice">
              <input
                type="radio"
                name="scope"
                value="one"
                defaultChecked
                required
              />
              <span>This lesson only</span>
            </label>
            <label className="choice">
              <input type="radio" name="scope" value="later" />
              <span>
                This and {laterCount} later lesson{laterCount === 1 ? "" : "s"}
              </span>
            </label>
          </div>
        </fieldset>
      ) : (
        <input type="hidden" name="scope" value="one" />
      )}

      <div className="form-group">
        <label className="choice">
          <input type="checkbox" name="confirmDelete" value="yes" required />
          <span>
            I want to delete{" "}
            {laterCount > 0 ? "the selected lessons" : "this lesson"}
          </span>
        </label>
      </div>

      {state.message ? <p className="plan-note">{state.message}</p> : null}

      <button type="submit" disabled={pending}>
        {pending ? "Deleting…" : "Delete lesson"}
      </button>
    </form>
  );
}
