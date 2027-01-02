export type Tutor = {
  id: string;
  name: string;
  email: string | null;
  isAdmin: boolean;
};

export const YEAR_LEVELS = [
  "Year 3",
  "Year 4",
  "Year 5",
  "Year 6",
  "Year 7",
  "Year 8",
  "Year 9",
  "Year 10",
  "Year 11",
  "Year 12",
] as const;

export function isAdmin(tutor: Tutor) {
  return tutor.isAdmin;
}
