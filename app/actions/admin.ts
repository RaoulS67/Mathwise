"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getCurrentTutor, verifyTutorCredentials } from "@/lib/auth";
import {
  confirmLesson,
  createLesson,
  createWeeklyLessons,
  deleteLaterMatchingLessons,
  deleteLesson,
  getLessonForTutor,
} from "@/lib/lessons";
import type { LessonStatus } from "@/lib/lesson-types";
import { createSession, deleteSession } from "@/lib/session";
import { isAdmin, YEAR_LEVELS } from "@/lib/tutor-types";
import { addDays, mondayOf, weeklyDates } from "@/lib/week";
import { createTutor, getTutorById, isAdminConfigured } from "@/lib/tutors";

export type LoginState = {
  message?: string;
};

export type FormState = {
  message?: string;
  success?: string;
};

const OUTCOMES: Exclude<LessonStatus, "scheduled">[] = [
  "happened",
  "cancelled",
  "no-show",
];

function readString(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

export async function loginTutor(
  _prev: LoginState,
  formData: FormData,
): Promise<LoginState> {
  if (!isAdminConfigured()) {
    return { message: "Tutor login is not configured yet." };
  }

  const email = readString(formData, "email");
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { message: "Enter your email and password." };
  }

  let tutor;
  try {
    tutor = await verifyTutorCredentials(email, password);
  } catch {
    return {
      message: "Tutor login is unavailable right now. Please try again.",
    };
  }

  if (!tutor) {
    return { message: "Those login details are not correct." };
  }

  await createSession(tutor.id);
  redirect("/tutors");
}

export async function logoutTutor() {
  await deleteSession();
  redirect("/tutors");
}

export async function addLesson(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const tutor = await getCurrentTutor();
  if (!tutor) {
    redirect("/tutors");
  }
  if (!isAdmin(tutor)) {
    return { message: "Only admins can add sessions." };
  }

  const tutorId = readString(formData, "tutorId");
  const studentName = readString(formData, "studentName");
  const year = readString(formData, "year");
  const lessonDate = readString(formData, "lessonDate");
  const startTime = readString(formData, "startTime");
  const durationRaw = readString(formData, "durationMinutes") || "60";
  const sessionType = readString(formData, "sessionType");
  const suburb = readString(formData, "suburb");
  const repeat = readString(formData, "repeat") || "once";
  const repeatUntil = readString(formData, "repeatUntil");
  const durationMinutes = Number(durationRaw);

  if (!(await getTutorById(tutorId))) {
    return { message: "Select the tutor for this lesson." };
  }
  if (!studentName) {
    return { message: "Enter the student’s first name." };
  }
  if (!YEAR_LEVELS.includes(year as (typeof YEAR_LEVELS)[number])) {
    return { message: "Select the student’s year level." };
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(lessonDate)) {
    return { message: "Enter the lesson date." };
  }
  if (!/^\d{2}:\d{2}$/.test(startTime)) {
    return { message: "Enter the lesson start time." };
  }
  if (![45, 60, 90, 120].includes(durationMinutes)) {
    return { message: "Select a lesson length." };
  }
  if (sessionType !== "Online" && sessionType !== "In person") {
    return { message: "Select whether the lesson is online or in person." };
  }
  const sessionKind: "Online" | "In person" =
    sessionType === "In person" ? "In person" : "Online";
  if (repeat !== "once" && repeat !== "weekly") {
    return { message: "Select whether this lesson repeats." };
  }
  if (repeat === "weekly") {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(repeatUntil)) {
      return { message: "Enter the last date for the weekly lessons." };
    }
    if (repeatUntil < lessonDate) {
      return { message: "The last weekly date must be on or after the first lesson." };
    }
    if (repeatUntil > addDays(lessonDate, 7 * 51)) {
      return { message: "Weekly lessons can run for up to 52 weeks." };
    }
    if (weeklyDates(lessonDate, repeatUntil).length === 0) {
      return { message: "Enter the last date for the weekly lessons." };
    }
  }

  const lesson = {
    tutorId,
    studentName,
    year,
    lessonDate,
    startTime,
    durationMinutes,
    sessionType: sessionKind,
    suburb,
  };

  try {
    if (repeat === "weekly") {
      const count = await createWeeklyLessons(lesson, repeatUntil);
      revalidatePath("/tutors");
      return {
        success:
          count === 1
            ? "Lesson added to the calendar."
            : `${count} weekly lessons added to the calendar.`,
      };
    }

    await createLesson(lesson);
  } catch {
    return { message: "The lesson could not be saved. Please try again." };
  }

  revalidatePath("/tutors");
  return { success: "Lesson added to the calendar." };
}

export async function removeLesson(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const tutor = await getCurrentTutor();
  if (!tutor) {
    redirect("/tutors");
  }
  if (!isAdmin(tutor)) {
    return { message: "Only admins can delete lessons." };
  }

  const lessonId = readString(formData, "lessonId");
  const scope = readString(formData, "scope") || "one";
  const confirmed = formData.get("confirmDelete") === "yes";

  if (!confirmed) {
    return { message: "Tick the box to confirm you want to delete." };
  }
  if (scope !== "one" && scope !== "later") {
    return { message: "Select which lessons to delete." };
  }

  const existing = await getLessonForTutor(tutor, lessonId);
  if (!existing) {
    return { message: "That lesson is not available on your login." };
  }

  const week = mondayOf(existing.lessonDate);

  try {
    if (scope === "later") {
      await deleteLaterMatchingLessons(tutor, existing.id);
    } else {
      await deleteLesson(tutor, existing.id);
    }
  } catch {
    return { message: "The lesson could not be deleted. Please try again." };
  }

  revalidatePath("/tutors");
  redirect(`/tutors?week=${week}`);
}

export async function addTutor(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const tutor = await getCurrentTutor();
  if (!tutor) {
    redirect("/tutors");
  }
  if (!isAdmin(tutor)) {
    return { message: "Only admins can add tutors." };
  }

  const name = readString(formData, "name");
  const email = readString(formData, "email").toLowerCase();
  const password = String(formData.get("password") ?? "");
  const makeAdmin = formData.get("isAdmin") === "yes";

  if (!name) {
    return { message: "Enter the tutor’s name." };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { message: "Enter a valid email address." };
  }
  if (password.length < 8) {
    return { message: "Use a password of at least 8 characters." };
  }

  try {
    await createTutor({
      name,
      email,
      password,
      isAdmin: makeAdmin,
    });
  } catch (error) {
    if (
      error instanceof Error &&
      error.message === "A tutor with that email already exists."
    ) {
      return { message: error.message };
    }
    return { message: "The tutor could not be saved. Please try again." };
  }

  revalidatePath("/tutors");
  return { success: "Tutor added." };
}

export async function submitLessonConfirmation(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const tutor = await getCurrentTutor();
  if (!tutor) {
    redirect("/tutors");
  }

  const lessonId = readString(formData, "lessonId");
  const status = readString(formData, "status") as Exclude<
    LessonStatus,
    "scheduled"
  >;
  const topics = readString(formData, "topics");
  const homework = readString(formData, "homework");
  const progress = readString(formData, "progress");
  const notes = readString(formData, "notes");
  const followUp = formData.get("followUp") === "yes";
  const confirmed = formData.get("confirmed") === "yes";

  const lesson = await getLessonForTutor(tutor, lessonId);
  if (!lesson) {
    return { message: "That lesson is not available on your login." };
  }
  if (!OUTCOMES.includes(status)) {
    return { message: "Confirm whether the lesson happened." };
  }
  if (status === "happened" && !confirmed) {
    return { message: "Tick the box to confirm the lesson happened." };
  }

  try {
    await confirmLesson(tutor, lesson.id, {
      status,
      topics,
      homework,
      progress,
      notes,
      followUp,
    });
  } catch {
    return { message: "The confirmation could not be saved. Please try again." };
  }

  revalidatePath("/tutors");
  return { success: "Lesson confirmation saved." };
}
