import { localizedPath, getCurrentLocale } from "./locales.mjs"
export function navigate(path) {
  window.location.href = localizedPath(path, getCurrentLocale())
}
