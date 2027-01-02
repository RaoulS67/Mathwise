import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { AdminDashboard } from "@/components/admin-dashboard";
import { AdminLoginForm } from "@/components/admin-login-form";
import { getCurrentTutor } from "@/lib/auth";
import {
  countLaterMatchingLessons,
  getLessonForTutor,
  getLessonsForWeek,
} from "@/lib/lessons";
import { isAdmin } from "@/lib/tutor-types";
import { isAdminConfigured, listTutors } from "@/lib/tutors";
import { mondayOf, todayInSydney } from "@/lib/week";

export const metadata: Metadata = {
  title: "Tutors – MathWise",
  description: "Tutor login for viewing lessons and confirming they happened.",
  robots: { index: false, follow: false },
};

async function AdminContent({
  searchParams,
}: {
  searchParams: Promise<{ week?: string; lesson?: string }>;
}) {
  // Wait for a real request before reading Worker secrets. A CI build without
  // .env.local would otherwise prerender the "login unavailable" page.
  await connection();

  if (!isAdminConfigured()) {
    return (
      <div className="thanks-card">
        <h1>Tutor login unavailable</h1>
        <p className="description">
          Tutor accounts have not been configured on this server yet.
        </p>
      </div>
    );
  }

  let tutor;
  try {
    tutor = await getCurrentTutor();
  } catch {
    return (
      <div className="thanks-card">
        <h1>Tutor login unavailable</h1>
        <p className="description">
          Tutor accounts could not be loaded from the database yet.
        </p>
      </div>
    );
  }

  if (!tutor) {
    return (
      <div className="admin-login">
        <AdminLoginForm />
      </div>
    );
  }

  const params = await searchParams;
  const today = todayInSydney();
  const requestedWeek =
    params.week && /^\d{4}-\d{2}-\d{2}$/.test(params.week)
      ? params.week
      : today;
  const monday = mondayOf(requestedWeek);

  try {
    const [lessons, tutors] = await Promise.all([
      getLessonsForWeek(tutor, monday),
      listTutors(),
    ]);
    const selectedLesson = params.lesson
      ? await getLessonForTutor(tutor, params.lesson)
      : null;
    const laterCount =
      selectedLesson && isAdmin(tutor)
        ? await countLaterMatchingLessons(selectedLesson)
        : 0;

    return (
      <AdminDashboard
        tutor={tutor}
        tutors={tutors}
        lessons={lessons}
        selectedLesson={selectedLesson}
        monday={monday}
        today={today}
        laterCount={laterCount}
      />
    );
  } catch {
    return (
      <AdminDashboard
        tutor={tutor}
        tutors={[]}
        lessons={[]}
        selectedLesson={null}
        monday={monday}
        today={today}
        loadError="Lessons could not be loaded from the database yet."
      />
    );
  }
}

export default function TutorsPage({
  searchParams,
}: {
  searchParams: Promise<{ week?: string; lesson?: string }>;
}) {
  return (
    <div className="page-admin">
      <div className="admin-wrapper">
        <Suspense fallback={<p className="description">Loading tutors…</p>}>
          <AdminContent searchParams={searchParams} />
        </Suspense>
      </div>
    </div>
  );
}
