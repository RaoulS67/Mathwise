import "server-only";

import type { Lesson, LessonStatus } from "@/lib/lesson-types";
import { getSupabase } from "@/lib/supabase";
import { isAdmin, type Tutor } from "@/lib/tutor-types";
import { getTutorById, listTutors } from "@/lib/tutors";
import { addDays, formatTime, weekdayOf, weeklyDates } from "@/lib/week";

export type { Lesson, LessonStatus };

type LessonRow = {
  id: string;
  tutor_id: string;
  student_name: string;
  year: string;
  lesson_date: string;
  start_time: string;
  duration_minutes: number;
  session_type: "Online" | "In person";
  suburb: string | null;
  status: LessonStatus;
  topics: string | null;
  homework: string | null;
  progress: string | null;
  notes: string | null;
  follow_up: boolean;
  confirmed_at: string | null;
};

async function tutorNameMap() {
  const tutors = await listTutors();
  return new Map(tutors.map((tutor) => [tutor.id, tutor.name]));
}

function mapLesson(row: LessonRow, names: Map<string, string>): Lesson {
  return {
    id: row.id,
    tutorId: row.tutor_id,
    tutorName: names.get(row.tutor_id) ?? "Unknown tutor",
    studentName: row.student_name,
    year: row.year,
    lessonDate: row.lesson_date,
    startTime: formatTime(row.start_time),
    durationMinutes: row.duration_minutes,
    sessionType: row.session_type,
    suburb: row.suburb ?? "",
    status: row.status,
    topics: row.topics ?? "",
    homework: row.homework ?? "",
    progress: row.progress ?? "",
    notes: row.notes ?? "",
    followUp: row.follow_up,
    confirmedAt: row.confirmed_at,
  };
}

export async function getLessonsForWeek(tutor: Tutor, monday: string) {
  const sunday = addDays(monday, 6);
  let query = getSupabase()
    .from("lessons")
    .select(
      "id, tutor_id, student_name, year, lesson_date, start_time, duration_minutes, session_type, suburb, status, topics, homework, progress, notes, follow_up, confirmed_at",
    )
    .gte("lesson_date", monday)
    .lte("lesson_date", sunday)
    .order("lesson_date", { ascending: true })
    .order("start_time", { ascending: true });

  if (!isAdmin(tutor)) {
    query = query.eq("tutor_id", tutor.id);
  }

  const { data, error } = await query;
  if (error) {
    throw new Error(error.message);
  }

  const names = await tutorNameMap();
  return ((data ?? []) as LessonRow[])
    .map((row) => mapLesson(row, names))
    .filter((lesson) => isAdmin(tutor) || lesson.tutorId === tutor.id);
}

export async function getLessonForTutor(tutor: Tutor, lessonId: string) {
  const { data, error } = await getSupabase()
    .from("lessons")
    .select(
      "id, tutor_id, student_name, year, lesson_date, start_time, duration_minutes, session_type, suburb, status, topics, homework, progress, notes, follow_up, confirmed_at",
    )
    .eq("id", lessonId)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }
  if (!data) return null;

  const names = await tutorNameMap();
  const lesson = mapLesson(data as LessonRow, names);
  if (!isAdmin(tutor) && lesson.tutorId !== tutor.id) return null;
  return lesson;
}

type NewLesson = {
  tutorId: string;
  studentName: string;
  year: string;
  lessonDate: string;
  startTime: string;
  durationMinutes: number;
  sessionType: "Online" | "In person";
  suburb: string;
};

function lessonInsert(input: NewLesson, lessonDate: string) {
  return {
    tutor_id: input.tutorId,
    student_name: input.studentName,
    year: input.year,
    lesson_date: lessonDate,
    start_time: input.startTime,
    duration_minutes: input.durationMinutes,
    session_type: input.sessionType,
    suburb: input.suburb || null,
    status: "scheduled" as const,
  };
}

export async function createLesson(input: NewLesson) {
  const tutor = await getTutorById(input.tutorId);
  if (!tutor) {
    throw new Error("Unknown tutor");
  }

  const { error } = await getSupabase()
    .from("lessons")
    .insert(lessonInsert(input, input.lessonDate));

  if (error) {
    throw new Error(error.message);
  }
}

export async function createWeeklyLessons(
  input: NewLesson,
  repeatUntil: string,
) {
  const tutor = await getTutorById(input.tutorId);
  if (!tutor) {
    throw new Error("Unknown tutor");
  }

  const dates = weeklyDates(input.lessonDate, repeatUntil);
  if (dates.length === 0) {
    throw new Error("No weekly lessons to add");
  }

  const { error } = await getSupabase()
    .from("lessons")
    .insert(dates.map((lessonDate) => lessonInsert(input, lessonDate)));

  if (error) {
    throw new Error(error.message);
  }

  return dates.length;
}

async function matchingLessonsFrom(lesson: Lesson) {
  const { data, error } = await getSupabase()
    .from("lessons")
    .select(
      "id, lesson_date, start_time, duration_minutes, session_type, tutor_id, student_name, year",
    )
    .eq("tutor_id", lesson.tutorId)
    .eq("student_name", lesson.studentName)
    .eq("year", lesson.year)
    .eq("duration_minutes", lesson.durationMinutes)
    .eq("session_type", lesson.sessionType)
    .gte("lesson_date", lesson.lessonDate);

  if (error) {
    throw new Error(error.message);
  }

  const weekday = weekdayOf(lesson.lessonDate);
  return (
    (data ?? []) as {
      id: string;
      lesson_date: string;
      start_time: string;
    }[]
  ).filter(
    (row) =>
      formatTime(row.start_time) === lesson.startTime &&
      weekdayOf(row.lesson_date) === weekday,
  );
}

export async function countLaterMatchingLessons(lesson: Lesson) {
  const matches = await matchingLessonsFrom(lesson);
  return matches.filter((row) => row.id !== lesson.id).length;
}

export async function deleteLesson(tutor: Tutor, lessonId: string) {
  if (!isAdmin(tutor)) {
    throw new Error("Only admins can delete lessons");
  }

  const lesson = await getLessonForTutor(tutor, lessonId);
  if (!lesson) {
    throw new Error("Lesson not found");
  }

  const { error } = await getSupabase()
    .from("lessons")
    .delete()
    .eq("id", lesson.id);

  if (error) {
    throw new Error(error.message);
  }

  return lesson;
}

export async function deleteLaterMatchingLessons(
  tutor: Tutor,
  lessonId: string,
) {
  if (!isAdmin(tutor)) {
    throw new Error("Only admins can delete lessons");
  }

  const lesson = await getLessonForTutor(tutor, lessonId);
  if (!lesson) {
    throw new Error("Lesson not found");
  }

  const ids = (await matchingLessonsFrom(lesson)).map((row) => row.id);

  if (ids.length === 0) {
    throw new Error("Lesson not found");
  }

  const { error: deleteError } = await getSupabase()
    .from("lessons")
    .delete()
    .in("id", ids);

  if (deleteError) {
    throw new Error(deleteError.message);
  }

  return { lesson, count: ids.length };
}

export async function confirmLesson(
  tutor: Tutor,
  lessonId: string,
  input: {
    status: Exclude<LessonStatus, "scheduled">;
    topics: string;
    homework: string;
    progress: string;
    notes: string;
    followUp: boolean;
  },
) {
  let query = getSupabase()
    .from("lessons")
    .update({
      status: input.status,
      topics: input.topics || null,
      homework: input.homework || null,
      progress: input.progress || null,
      notes: input.notes || null,
      follow_up: input.followUp,
      confirmed_at: new Date().toISOString(),
    })
    .eq("id", lessonId);

  if (!isAdmin(tutor)) {
    query = query.eq("tutor_id", tutor.id);
  }

  const { error } = await query;
  if (error) {
    throw new Error(error.message);
  }
}
