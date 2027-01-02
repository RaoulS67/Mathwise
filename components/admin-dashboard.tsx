import { logoutTutor } from "@/app/actions/admin";
import { AddLessonForm } from "@/components/add-lesson-form";
import { AddTutorForm } from "@/components/add-tutor-form";
import { LessonConfirmForm } from "@/components/lesson-confirm-form";
import { LessonDeleteForm } from "@/components/lesson-delete-form";
import { WeekCalendar } from "@/components/week-calendar";
import type { Lesson } from "@/lib/lesson-types";
import { isAdmin, type Tutor } from "@/lib/tutor-types";

export function AdminDashboard({
  tutor,
  tutors,
  lessons,
  selectedLesson,
  monday,
  today,
  laterCount = 0,
  loadError,
}: {
  tutor: Tutor;
  tutors: Tutor[];
  lessons: Lesson[];
  selectedLesson: Lesson | null;
  monday: string;
  today: string;
  laterCount?: number;
  loadError?: string;
}) {
  const admin = isAdmin(tutor);

  return (
    <>
      <div className="thanks-card admin-header">
        <h1>Signed in as {tutor.name}</h1>
        <p className="description">
          {admin
            ? "Add, repeat, and delete lessons, and add tutors. Tutors can only see and confirm their own sessions."
            : "Open a lesson on your calendar to confirm it and add any notes."}
        </p>
        <form action={logoutTutor}>
          <button type="submit">Sign out</button>
        </form>
      </div>

      {loadError ? (
        <div className="privacy-content">
          <p>{loadError}</p>
        </div>
      ) : (
        <WeekCalendar
          monday={monday}
          lessons={lessons}
          selectedId={selectedLesson?.id}
          showTutor={admin}
        />
      )}

      {selectedLesson ? <LessonConfirmForm lesson={selectedLesson} /> : null}

      {admin && selectedLesson ? (
        <LessonDeleteForm lesson={selectedLesson} laterCount={laterCount} />
      ) : null}

      {admin ? (
        <>
          <AddLessonForm
            today={today}
            tutors={tutors.map((item) => ({ id: item.id, name: item.name }))}
          />
          <AddTutorForm tutors={tutors} />
        </>
      ) : null}
    </>
  );
}
