import { t, translate, isEnglish } from "../lib/i18n"
export function Loading() {
  return <div className="state-card">{translate("Cargando...")}</div>
}

export function ErrorBox({ message, retry }) {
  return (
    <div className="state-card error-box">
      <strong>{translate("No se pudo cargar")}</strong>
      <span>{translate(message)}</span>
      {retry && <button onClick={retry}>{translate("Reintentar")}</button>}
    </div>
  )
}

export function Empty({ children }) {
  return <div className="state-card">{children}</div>
}

export function Status({ value }) {
  const safe = String(value || "").toLowerCase().replaceAll("_", "-")
  return <span className={`status-badge status-${safe}`}>{translate(String(value || "").replaceAll("_", " "))}</span>
}
