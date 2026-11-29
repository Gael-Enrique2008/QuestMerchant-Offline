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
        setOfflineStatus(t('Sin conexión. Los precios y existencias guardados pueden haber cambiado.', 'Offline. Saved prices and stock may have changed.'))
      } else {
        setOfflineStatus(usingCache
          ? t('Mostrando datos guardados. Los precios y existencias pueden haber cambiado.', 'Showing saved data. Prices and stock may have changed.')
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
            placeholder={t('Buscar productos...', 'Search products...')}
            aria-label={t('Buscar productos', 'Search products')}
            disabled={!setSearch}
          />
        </div>

        <div className="top-actions">
              <select className="language-select" aria-label={t("Idioma", "Language")}
                value={isEnglish() ? "en" : "es"}
                onChange={(event) => {
                  const path = location.pathname.replace(/^\/en(?=\/|$)/, "") || "/"
                  const supported = path === "/" || /^\/producto\/[^/]+\/?$/.test(path)
                  const target = supported ? path : "/"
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
            <span>{t("Carrito", "Cart")} ({count})</span>
          </button>

          {!usuario ? (
            <button
              className="account-login"
              onClick={() => navigate("/login")}
            >
              {t('Iniciar sesión', 'Sign in')}
            </button>
          ) : (
            <div className="account-wrapper">

              <button
                className="account-trigger"
                onClick={() =>
                  setShowAccount((prev) => !prev)
                }
                aria-expanded={showAccount}
                aria-label={t('Menú de cuenta', 'Account menu')}
              >
                <img
                  src={`/avatars/${avatar}`}
                  alt={t('Avatar del usuario', 'User avatar')}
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
                    <small>{t('Mi cuenta', 'My account')}</small>
                  </div>

                  <button
                    type="button"
                    onClick={() => goTo("/me-gusta")}
                  >
                    {t('♥ Mis favoritos', '♥ My favorites')}
                  </button>

                  <button
                    onClick={() => goTo("/pedidos")}
                  >
                    {t('Mis pedidos', 'My orders')}
                  </button>

                  <button
                    onClick={() => {
                      setShowAccount(false)
                      setShowAvatars(true)
                    }}
                  >
                    {t('Cambiar avatar', 'Change avatar')}
                  </button>

                  {usuario.rol === "ADMIN" && (
                    <button
                      onClick={() => goTo("/admin")}
                    >
                      {t('Panel administrador', 'Admin panel')}
                    </button>
                  )}

                  <div className="account-menu-divider" />

                  <button
                    className="account-logout"
                    onClick={handleLogout}
                  >
                    {t('Cerrar sesión', 'Sign out')}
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
        {t('Quest Merchant · Tu próxima aventura comienza aquí', 'Quest Merchant · Your next adventure starts here')}
      </footer>

      <Drawer
        open={showAvatars}
        onOpenChange={setShowAvatars}
        side="right"
        ariaLabel={t('Seleccionar avatar', 'Select avatar')}
        className="avatar-drawer"
        backdropClassName="avatar-drawer-backdrop"
      >
        <div className="avatar-drawer-header">
          <div>
            <span className="eyebrow">{t('PERSONAJE', 'CHARACTER')}</span>
            <h2>{t('Elige tu clase', 'Choose your class')}</h2>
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
