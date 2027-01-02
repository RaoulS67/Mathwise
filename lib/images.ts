const STORAGE_BASE =
  "https://fkvitvidbnlqwxpwdnxu.supabase.co/storage/v1/object/public/Public";

export function publicImage(path: string) {
  return `${STORAGE_BASE}/${path
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/")}`;
}

export const SITE_LOGO = publicImage("logo1.png");
export const SITE_FAVICON = publicImage("favicon.png");
export const HERO_IMAGE = publicImage("example.jpeg");
export const CONSTELLATION_IMAGE = publicImage("constellation.svg");

export function tutorPhoto(filename: string) {
  return publicImage(`Tutor photos/${filename}`);
}
