import { localizedPath, isEnglish } from "./i18n"
export function navigate(path) {
  window.location.href = localizedPath(path, isEnglish() ? "en" : "es")
}
