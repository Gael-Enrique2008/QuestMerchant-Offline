import { t, translate, isEnglish } from "../lib/i18n"

import { useEffect, useState } from "react"
import { useCartStore, selectCount } from "../store/cartStore"
import { useAuthStore } from "../store/authStore"
import { useAvatarStore } from "../store/avatarStore"
import { Drawer } from "@/components/motion/drawer"

const avatarOptions = [
  ["star.svg", "Estrella"],
  ["leaf.svg", "Hoja"],
  ["ruedita.svg", "Rueda"],
  ["flame.svg", "Fuego"],
  ["biohazard.svg", "Biohazard"],
  ["copo.svg", "Copo"],
  ["mask.svg", "Máscara"],
  ["origami.svg", "Origami"],
  ["rose.svg", "Rosa"]
]

export default function ClientShell({
  children,
  navigate,
  search,
  setSearch
}) {
  const usuario = useAuthStore((state) => state.usuario)
  const logout = useAuthStore((state) => state.logout)

  const count = useCartStore(selectCount(usuario?.id))

  const avatar = useAvatarStore(
    (state) => state.avatars[usuario?.id] || "star.svg"
  )

  const setAvatar = useAvatarStore(
    (state) => state.setAvatar
  )

  const [showAvatars, setShowAvatars] = useState(false)
  const [showAccount, setShowAccount] = useState(false)
  const [offlineStatus, setOfflineStatus] = useState("")

  useEffect(() => {
    function showConnection(usingCache = false) {
      if (!navigator.onLine) {
        setOfflineStatus(translate("Sin conexión. Los precios y existencias guardados pueden haber cambiado."))
      } else {
        setOfflineStatus(usingCache
          ? translate("Mostrando datos guardados. Los precios y existencias pueden haber cambiado.")
          : "")
      }
    }

    const connectionChanged = () => showConnection()
    const catalogFromCache = () => showConnection(true)
    showConnection()
    window.addEventListener("offline", connectionChanged)
    window.addEventListener("online", connectionChanged)
    window.addEventListener("quest:catalog-cache", catalogFromCache)
    return () => {
      window.removeEventListener("offline", connectionChanged)
      window.removeEventListener("online", connectionChanged)
      window.removeEventListener("quest:catalog-cache", catalogFromCache)
    }
  }, [])


  const handleLogout = () => {
    logout()
    setShowAccount(false)
    navigate("/")
  }

  const goTo = (path) => {
    setShowAccount(false)
    navigate(path)
  }

  return (
    <div className="client-shell">

      <header className="topbar">

        <button
          className="brand"
          onClick={() => navigate("/")}
        >
          Quest Merchant
        </button>

        <div className="topbar-search">
          <input
            className="search"
            type="search"
            value={search || ""}
            onChange={(e) => setSearch?.(e.target.value)}
            placeholder={translate("Buscar productos...")}
            aria-label={translate("Buscar productos")}
            disabled={!setSearch}
          />
        </div>

        <div className="top-actions">
              <select className="language-select" aria-label={translate("Idioma")}
                value={isEnglish() ? "en" : "es"}
                onChange={(event) => {
                  const path = location.pathname.replace(/^\/en(?=\/|$)/, "") || "/"
                  const target = path
                  location.href = (event.target.value === "en" ? "/en" : "") + target + location.search
                }}>
                <option value="es">ES</option>
                <option value="en">EN</option>
              </select>

          <button
            className="ghost cart-button"
            onClick={() =>
              usuario
                ? navigate("/carrito")
                : navigate("/login")
            }
          >
            🛒
            <span>{translate("Carrito")} ({count})</span>
          </button>

          {!usuario ? (
            <button
              className="account-login"
              onClick={() => navigate("/login")}
            >
              {translate("Iniciar sesión")}
            </button>
          ) : (
            <div className="account-wrapper">

              <button
                className="account-trigger"
                onClick={() =>
                  setShowAccount((prev) => !prev)
                }
                aria-expanded={showAccount}
                aria-label={translate("Menú de cuenta")}
              >
                <img
                  src={`/avatars/${avatar}`}
                  alt={translate("Avatar del usuario")}
                  onError={(e) => {
                    e.currentTarget.onerror = null
                    e.currentTarget.src = "/avatars/star.svg"
                  }}
                />
                <span>{usuario.nombre}</span>
                <span className="account-chevron">⌄</span>
              </button>

              {showAccount && (
                <div className="account-menu">

                  <div className="account-menu-heading">
                    <strong>{usuario.nombre}</strong>
                    <small>{translate("Mi cuenta")}</small>
                  </div>

                  <button
                    type="button"
                    onClick={() => goTo("/me-gusta")}
                  >
                    {translate("♥ Mis favoritos")}
                  </button>

                  <button
                    onClick={() => goTo("/pedidos")}
                  >
                    {translate("Mis pedidos")}
                  </button>

                  <button
                    onClick={() => {
                      setShowAccount(false)
                      setShowAvatars(true)
                    }}
                  >
                    {translate("Cambiar avatar")}
                  </button>

                  {usuario.rol === "ADMIN" && (
                    <button
                      onClick={() => goTo("/admin")}
                    >
                      {translate("Panel administrador")}
                    </button>
                  )}

                  <div className="account-menu-divider" />

                  <button
                    className="account-logout"
                    onClick={handleLogout}
                  >
                    {translate("Cerrar sesión")}
                  </button>

                </div>
              )}
            </div>
          )}

        </div>
      </header>

      <main className="content content-full">
        <p id="offline-status" role="status" hidden={!offlineStatus}>
          {offlineStatus}
        </p>
        {children}
      </main>

      <footer className="footer footer-full">
        {translate("Quest Merchant · Tu próxima aventura comienza aquí")}
      </footer>

      <Drawer
        open={showAvatars}
        onOpenChange={setShowAvatars}
        side="right"
        ariaLabel={translate("Seleccionar avatar")}
        className="avatar-drawer"
        backdropClassName="avatar-drawer-backdrop"
      >
        <div className="avatar-drawer-header">
          <div>
            <span className="eyebrow">{translate("PERSONAJE")}</span>
            <h2>{translate("Elige tu clase")}</h2>
          </div>

          <button
            className="ghost"
            onClick={() => setShowAvatars(false)}
          >
            ✕
          </button>
        </div>

        <div className="avatar-drawer-grid">
          {avatarOptions.map(([file, name]) => (
            <button
              key={file}
              className={
                avatar === file
                  ? "avatar-drawer-option selected"
                  : "avatar-drawer-option"
              }
              onClick={() => {
                setAvatar(usuario.id, file)
                setShowAvatars(false)
              }}
            >
              <img
                src={`/avatars/${file}`}
                alt={translate(name)}
              />
              <span>{translate(name)}</span>
            </button>
          ))}
        </div>
      </Drawer>

    </div>
  )
}
