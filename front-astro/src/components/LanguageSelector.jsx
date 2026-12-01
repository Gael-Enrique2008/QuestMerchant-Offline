import { isEnglish, translate, changeLanguage } from "../lib/i18n"
export default function LanguageSelector() {
  return <select className="language-select" aria-label={translate("Idioma")} value={isEnglish() ? "en" : "es"} onChange={event => changeLanguage(event.target.value)}>
    <option value="es">ES</option><option value="en">EN</option>
  </select>
}
