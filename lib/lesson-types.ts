export type LessonStatus = "scheduled" | "happened" | "cancelled" | "no-show";

export type Lesson = {
  id: string;
  tutorId: string;
  tutorName: string;
  studentName: string;
  year: string;
  lessonDate: string;
  startTime: string;
  durationMinutes: number;
  sessionType: "Online" | "In person";
  suburb: string;
  status: LessonStatus;
  topics: string;
  homework: string;
  progress: string;
  notes: string;
  followUp: boolean;
  confirmedAt: string | null;
};
