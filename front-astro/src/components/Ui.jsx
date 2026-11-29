import { t, translate, isEnglish } from "../lib/i18n"
export function Loading() {
  return <div className="state-card">{t('Cargando...', 'Loading...')}</div>
}

export function ErrorBox({ message, retry }) {
  return (
    <div className="state-card error-box">
      <strong>{t('No se pudo cargar', 'Could not load')}</strong>
      <span>{message === "Esta consulta no está guardada. Conéctate a Internet y vuelve a intentarlo." ? t(message, "This query has not been saved. Connect to the internet and try again.") : message}</span>
      {retry && <button onClick={retry}>{t('Reintentar', 'Retry')}</button>}
    </div>
  )
}

export function Empty({ children }) {
  return <div className="state-card">{children}</div>
}

export function Status({ value }) {
  const safe = String(value || "").toLowerCase().replaceAll("_", "-")
  return <span className={`status-badge status-${safe}`}>{String(value || "").replaceAll("_", " ")}</span>
}
