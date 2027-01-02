import "server-only";

import { cache } from "react";
import { getSupabase, getSupabaseAuth } from "@/lib/supabase";
import type { Tutor } from "@/lib/tutor-types";

export type { Tutor };
export { YEAR_LEVELS, isAdmin } from "@/lib/tutor-types";

const SEED_TUTORS = [
  {
    id: "alex",
    name: "Alex Chan",
    email: "alex.chan1247@gmail.com",
    passwordEnv: "TUTOR_PASSWORD_ALEX",
    isAdmin: true,
  },
  {
    id: "raoul",
    name: "Raoul Sohal",
    email: "raoul.sohal@gmail.com",
    passwordEnv: "TUTOR_PASSWORD_RAOUL",
    isAdmin: true,
  },
  {
    id: "jack",
    name: "Jack Moon",
    email: null,
    passwordEnv: "TUTOR_PASSWORD_JACK",
    isAdmin: false,
  },
  {
    id: "eyal",
    name: "Eyal Tsafnat",
    email: null,
    passwordEnv: "TUTOR_PASSWORD_EYAL",
    isAdmin: false,
  },
  {
    id: "siyuan",
    name: "Siyuan Qiu",
    email: null,
    passwordEnv: "TUTOR_PASSWORD_SIYUAN",
    isAdmin: false,
  },
] as const;

type AuthTutorUser = {
  id: string;
  email?: string;
  user_metadata?: {
    name?: string;
    tutor_id?: string;
    is_admin?: boolean;
  };
};

function seedTutor(id: string) {
  return SEED_TUTORS.find((tutor) => tutor.id === id);
}

async function listAuthUsers() {
  const { data, error } = await getSupabase().auth.admin.listUsers({
    perPage: 200,
  });
  if (error) {
    throw new Error(error.message);
  }
  return (data.users ?? []) as AuthTutorUser[];
}

async function ensureSeedUsers() {
  const users = await listAuthUsers();
  const byEmail = new Map(
    users
      .filter((user) => user.email)
      .map((user) => [user.email!.toLowerCase(), user]),
  );

  for (const tutor of SEED_TUTORS) {
    if (!tutor.email) continue;
    const password = process.env[tutor.passwordEnv];
    if (!password) continue;

    const existing = byEmail.get(tutor.email.toLowerCase());
    if (!existing) {
      const { error } = await getSupabase().auth.admin.createUser({
        email: tutor.email,
        password,
        email_confirm: true,
        user_metadata: {
          name: tutor.name,
          tutor_id: tutor.id,
          is_admin: tutor.isAdmin,
        },
      });
      if (error && !/already/i.test(error.message)) {
        throw new Error(error.message);
      }
      continue;
    }

    const metadata = existing.user_metadata ?? {};
    if (
      metadata.tutor_id !== tutor.id ||
      metadata.name !== tutor.name ||
      Boolean(metadata.is_admin) !== tutor.isAdmin
    ) {
      const { error } = await getSupabase().auth.admin.updateUserById(
        existing.id,
        {
          user_metadata: {
            name: tutor.name,
            tutor_id: tutor.id,
            is_admin: tutor.isAdmin,
          },
        },
      );
      if (error) {
        throw new Error(error.message);
      }
    }
  }
}

function tutorFromAuthUser(user: AuthTutorUser): Tutor | null {
  const email = user.email?.toLowerCase() ?? null;
  const tutorId = user.user_metadata?.tutor_id || user.id;
  const seeded = seedTutor(tutorId);
  const name = user.user_metadata?.name || seeded?.name;
  if (!name) return null;

  return {
    id: tutorId,
    name,
    email,
    isAdmin: Boolean(user.user_metadata?.is_admin || seeded?.isAdmin),
  };
}

export const listTutors = cache(async (): Promise<Tutor[]> => {
  await ensureSeedUsers();
  const users = await listAuthUsers();
  const tutors = new Map<string, Tutor>();

  for (const seed of SEED_TUTORS) {
    tutors.set(seed.id, {
      id: seed.id,
      name: seed.name,
      email: seed.email,
      isAdmin: seed.isAdmin,
    });
  }

  for (const user of users) {
    const tutor = tutorFromAuthUser(user);
    if (tutor) tutors.set(tutor.id, tutor);
  }

  return [...tutors.values()].sort((a, b) => a.name.localeCompare(b.name));
});

export async function getTutorById(id: string) {
  const tutors = await listTutors();
  return tutors.find((tutor) => tutor.id === id);
}

export async function getTutorByEmail(email: string) {
  const normalised = email.trim().toLowerCase();
  if (!normalised) return undefined;
  const tutors = await listTutors();
  return tutors.find((tutor) => tutor.email?.toLowerCase() === normalised);
}

export async function verifyTutorPassword(email: string, password: string) {
  const tutor = await getTutorByEmail(email);
  if (!tutor?.email) return null;

  const { error } = await getSupabaseAuth().auth.signInWithPassword({
    email: tutor.email,
    password,
  });
  if (error) return null;
  return tutor;
}

export async function createTutor(input: {
  name: string;
  email: string;
  password: string;
  isAdmin: boolean;
}) {
  const email = input.email.trim().toLowerCase();
  const existing = await getTutorByEmail(email);
  if (existing) {
    throw new Error("A tutor with that email already exists.");
  }

  const tutorId = crypto.randomUUID();
  const { error } = await getSupabase().auth.admin.createUser({
    email,
    password: input.password,
    email_confirm: true,
    user_metadata: {
      name: input.name,
      tutor_id: tutorId,
      is_admin: input.isAdmin,
    },
  });

  if (error) {
    if (/already/i.test(error.message)) {
      throw new Error("A tutor with that email already exists.");
    }
    throw new Error(error.message);
  }
}

export function isAdminConfigured() {
  return Boolean(
    process.env.SESSION_SECRET &&
      process.env.SUPABASE_URL &&
      process.env.SUPABASE_SECRET_KEY &&
      process.env.SUPABASE_PUBLIC_KEY,
  );
}
