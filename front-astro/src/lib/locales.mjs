// Registro único de idiomas públicos del frontend.
export const DEFAULT_LOCALE = "es"
export const LANGUAGES = Object.freeze({
  es: { label: "Español", format: "es-MX" },
  en: { label: "English", format: "en-US" }
})
export const LOCALES = Object.freeze(Object.keys(LANGUAGES))
export function isLocale(value) {
  return typeof value === "string" && Object.hasOwn(LANGUAGES, value)
}
export function localeFromPath(pathname = "/") {
  const first = pathname.split("/")[1]
  return isLocale(first) ? first : DEFAULT_LOCALE
}
export function stripLocale(pathname = "/") {
  const first = pathname.split("/")[1]
  return isLocale(first) ? (pathname.slice(first.length + 1) || "/") : pathname
}
export function localizedPath(path, locale = DEFAULT_LOCALE) {
  if (!path.startsWith("/") || path.startsWith("//")) return path
  const base = stripLocale(path)
  return (isLocale(locale) && locale !== DEFAULT_LOCALE ? "/" + locale : "") + base
}
export function getCurrentLocale() {
  return typeof window === "undefined" ? DEFAULT_LOCALE : localeFromPath(window.location.pathname)
}
export function getFormattingLocale() {
  return LANGUAGES[getCurrentLocale()].format
}
