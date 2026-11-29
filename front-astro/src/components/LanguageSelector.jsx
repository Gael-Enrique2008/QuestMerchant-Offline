import { isEnglish, translate } from "../lib/i18n"
export default function LanguageSelector() {
  return <select className="language-select" aria-label={translate("Idioma")} value={isEnglish() ? "en" : "es"} onChange={event => {
    const path = location.pathname.replace(/^\/en(?=\/|$)/, "") || "/";
    location.href = (event.target.value === "en" ? "/en" : "") + path + location.search + location.hash;
  }}><option value="es">ES</option><option value="en">EN</option></select>
}
