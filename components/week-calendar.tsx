import Link from "next/link";
import type { Lesson } from "@/lib/lesson-types";
import {
  CALENDAR_HOURS,
  addDays,
  formatDayLabel,
  formatWeekRange,
} from "@/lib/week";

function statusLabel(status: Lesson["status"]) {
  if (status === "happened") return "Confirmed";
  if (status === "cancelled") return "Cancelled";
  if (status === "no-show") return "No-show";
  return "Scheduled";
}

function hourOf(startTime: string) {
  return Number(startTime.slice(0, 2));
}

export function WeekCalendar({
  monday,
  lessons,
  selectedId,
  showTutor,
}: {
  monday: string;
  lessons: Lesson[];
  selectedId?: string;
  showTutor: boolean;
}) {
  const days = Array.from({ length: 7 }, (_, index) => addDays(monday, index));
  const previousWeek = addDays(monday, -7);
  const nextWeek = addDays(monday, 7);

  return (
    <section className="week-calendar">
      <div className="week-calendar-toolbar">
        <Link href={`/tutors?week=${previousWeek}`}>Previous week</Link>
        <h2>{formatWeekRange(monday)}</h2>
        <Link href={`/tutors?week=${nextWeek}`}>Next week</Link>
      </div>

      <div className="week-calendar-scroll">
        <div className="week-calendar-grid">
          <div className="week-calendar-corner" />
          {days.map((day) => (
            <div key={day} className="week-calendar-day">
              {formatDayLabel(day)}
            </div>
          ))}

          {CALENDAR_HOURS.map((hour) => (
            <div key={hour} className="week-calendar-hour-row">
              <div className="week-calendar-hour">
                {String(hour).padStart(2, "0")}:00
              </div>
              {days.map((day) => {
                const cellLessons = lessons.filter(
                  (lesson) =>
                    lesson.lessonDate === day && hourOf(lesson.startTime) === hour,
                );
                return (
                  <div key={`${day}-${hour}`} className="week-calendar-cell">
                    {cellLessons.map((lesson) => (
                      <Link
                        key={lesson.id}
                        href={`/tutors?week=${monday}&lesson=${lesson.id}`}
                        className={`week-lesson week-lesson-${lesson.status}${
                          selectedId === lesson.id ? " is-selected" : ""
                        }`}
                      >
                        <strong>
                          {lesson.startTime} {lesson.studentName}
                        </strong>
                        <span>
                          {lesson.year}
                          {showTutor ? ` · ${lesson.tutorName}` : ""}
                        </span>
                        <span>{statusLabel(lesson.status)}</span>
                      </Link>
                    ))}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
