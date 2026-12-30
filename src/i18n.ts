export const locales = ["en", "th"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

/** Deploy base path without a trailing slash: `""` at the domain root, `"/profile"` on a project page. */
export const base = import.meta.env.BASE_URL.replace(/\/$/, "");

export const ui = {
  en: {
    home: "Home",
    diary: "Diary",
    toggleTheme: "Toggle theme",
    language: "Language",
    languageName: "English",
    description: "Profile page",
  },
  th: {
    home: "หน้าหลัก",
    diary: "ไดอารี่",
    toggleTheme: "สลับธีม",
    language: "ภาษา",
    languageName: "ไทย",
    description: "หน้าโปรไฟล์",
  },
} satisfies Record<Locale, Record<string, string>>;

/** `/th/diary/` -> `/diary/`, `/th` -> `/`. Strips the deploy base, and the default locale has no prefix. */
export function pathWithoutLocale(pathname: string): string {
  const path = pathname.startsWith(`${base}/`) ? pathname.slice(base.length) : pathname === base ? "/" : pathname;
  for (const locale of locales) {
    if (locale === defaultLocale) continue;
    if (path === `/${locale}` || path.startsWith(`/${locale}/`)) {
      return path.slice(locale.length + 1) || "/";
    }
  }
  return path;
}

/** `localeUrl("th", "/diary")` -> `/th/diary`; `localeUrl("en", "/diary")` -> `/diary`; both gain the deploy base. */
export function localeUrl(locale: Locale, path: string): string {
  return base + (locale === defaultLocale ? path : `/${locale}${path}`);
}
