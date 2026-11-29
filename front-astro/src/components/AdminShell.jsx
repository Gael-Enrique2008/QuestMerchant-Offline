import { translate } from "../lib/i18n"
const items = [
  ["/admin", "Dashboard"],
  ["/admin/productos", "Productos"],
  ["/admin/categorias", "Categorías"],
  ["/admin/inventario", "Inventario"],
  ["/admin/pedidos", "Pedidos"],
  ["/admin/pagos", "Pagos"],
  ["/admin/facturas", "Facturas"],
  ["/admin/usuarios", "Usuarios"]
]

export default function AdminShell({ children, navigate, admin, logout, route }) {
  return (
    <div className="admin-shell">
      <aside className="admin-nav">
        <button className="admin-brand" onClick={() => navigate("/admin")}>Quest Merchant</button>
        <select aria-label={translate("Idioma")} value={location.pathname.startsWith("/en") ? "en" : "es"} onChange={event => {
          const path = location.pathname.replace(/^\/en(?=\/|$)/, "") || "/";
          location.href = (event.target.value === "en" ? "/en" : "") + path + location.search;
        }}><option value="es">ES</option><option value="en">EN</option></select>
        <span className="admin-kicker">{translate("PANEL ADMIN")}</span>
        <nav>
          {items.map(([path, label]) => (
            <button
              key={path}
              className={route === path ? "admin-link active" : "admin-link"}
              onClick={() => navigate(path)}
            >
              {translate(label)}
            </button>
          ))}
        </nav>
        <div className="admin-profile">
          <strong>{admin?.nombre}</strong>
          <span>{admin?.email}</span>
          <button className="ghost" onClick={() => navigate("/")}>{translate("Ver tienda")}</button>
          <button className="danger" onClick={logout}>{translate("Cerrar sesión")}</button>
        </div>
      </aside>
      <section className="admin-main">{children}</section>
    </div>
  )
}
