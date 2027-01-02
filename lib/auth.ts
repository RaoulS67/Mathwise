import "server-only";

import { cache } from "react";
import { readSession } from "@/lib/session";
import { getTutorById, verifyTutorPassword } from "@/lib/tutors";
import type { Tutor } from "@/lib/tutor-types";

export async function verifyTutorCredentials(email: string, password: string) {
  return verifyTutorPassword(email, password);
}

export const getCurrentTutor = cache(async (): Promise<Tutor | null> => {
  const session = await readSession();
  if (!session) return null;
  return (await getTutorById(session.tutorId)) ?? null;
});
