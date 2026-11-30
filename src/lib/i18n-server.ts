import { cookies } from "next/headers";
import { LOCALE_COOKIE, type Locale, resolveLocale } from "./i18n";

export function getServerLocale(): Locale {
  return resolveLocale(cookies().get(LOCALE_COOKIE)?.value);
}
