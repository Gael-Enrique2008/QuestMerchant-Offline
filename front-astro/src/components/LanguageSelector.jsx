import { translate, changeLanguage } from "../lib/i18n"
import { LANGUAGES, getCurrentLocale } from "../lib/locales.mjs"
export default function LanguageSelector() {
  return <select className="language-select" aria-label={translate("Idioma")} value={getCurrentLocale()} onChange={event => changeLanguage(event.target.value)}>
    {Object.entries(LANGUAGES).map(([code, config]) =>
      <option key={code} value={code} lang={code}>{config.label}</option>
    )}
  </select>
}
