import { getFormattingLocale } from "../../lib/locales.mjs"
import { useCatalogTranslations } from "../../lib/i18n"
import { translate } from "../../lib/i18n"

import ClientShell from "../../components/ClientShell"
import { Empty } from "../../components/Ui"
import { Q_CATEGORIAS } from "../../lib/queries"
import { useApi } from "../../lib/useApi"
import { useCartStore, selectItems } from "../../store/cartStore"
import { useAuthStore } from "../../store/authStore"
import { navigate } from "../../lib/navigate"

export default function Cart() {
  const usuario = useAuthStore((state) => state.usuario)
  const items = useCartStore(selectItems(usuario?.id))
  const update = useCartStore((state) => state.update)
  const remove = useCartStore((state) => state.remove)
  const setSelected = useCartStore((state) => state.setSelected)
  const setAllSelected = useCartStore((state) => state.setAllSelected)
  const categories = useApi(Q_CATEGORIAS, {}, [])
  const { translate: catalogTranslate, unavailable: catalogTranslationUnavailable } = useCatalogTranslations({ productos: items.map(item => ({ nombre: item.producto?.nombre })) })

  const seleccionados = items.filter((item) => item.seleccionado !== false)
  const todosSeleccionados = seleccionados.length === items.length
  const cantidadSeleccionada = seleccionados.reduce(
    (total, item) => total + item.cantidad,
    0
  )
  const totalSeleccionado = seleccionados.reduce(
    (total, item) => total + Number(item.producto.precio) * item.cantidad,
    0
  )

  return (
    <ClientShell
      navigate={navigate}
      categories={categories.data?.categorias || []}
      onCategory={() => navigate("/")}
    >
      <div className="section-heading">
        <div>
          <span className="eyebrow">{translate("TU COMPRA")}</span>
          <h1>{translate("Carrito")}</h1>
        </div>
      </div>

      {!usuario ? (
        <Empty>{translate("Inicia sesión para consultar tu carrito.")}</Empty>
      ) : !items.length ? (
        <Empty>{translate("Tu carrito está vacío. El dragón no se va a derrotar solo :p")}</Empty>
      ) : (
        <div className="cart-layout">
          <div className="cart-list">
            <div className="cart-selection-header">
              <label className="checkbox cart-selection-all">
                <input
                  type="checkbox"
                  checked={todosSeleccionados}
                  onChange={(event) =>
                    setAllSelected(usuario.id, event.target.checked)
                  }
                />
                {translate("Seleccionar todos")}
              </label>
              <span>
                {seleccionados.length} {translate("de")} {items.length} {translate("productos seleccionados")}
              </span>
            </div>

            {items.map((item) => (
              <div
                className={`cart-item ${item.seleccionado === false ? "cart-item-unselected" : ""}`}
                key={item.producto.id}
              >
                <label className="checkbox cart-select">
                  <input
                    type="checkbox"
                    checked={item.seleccionado !== false}
                    onChange={(event) =>
                      setSelected(usuario.id, item.producto.id, event.target.checked)
                    }
                    aria-label={`${translate("Incluir")} ${catalogTranslate(item.producto.nombre)} ${translate("en la compra")}`}
                  />
                </label>

                <img
                  src={item.producto.imagen || "/images/dados-arcanos.jpg"}
                  alt={catalogTranslate(item.producto.nombre)}
                />

                <div className="cart-item-info">
                  <h3>{catalogTranslate(item.producto.nombre)}</h3>
                  <span>
                    ${Number(item.producto.precio).toLocaleString(getFormattingLocale())}
                  </span>
                  {item.seleccionado === false && (
                    <small className="cart-reserved">{translate("Guardado para después")}</small>
                  )}
                </div>

                <div className="quantity-row compact">
                  <button
                    type="button"
                    className="ghost"
                    onClick={() =>
                      update(usuario.id, item.producto.id, item.cantidad - 1)
                    }
                  >
                    −
                  </button>
                  <strong>{item.cantidad}</strong>
                  <button
                    type="button"
                    className="ghost"
                    onClick={() =>
                      update(usuario.id, item.producto.id, item.cantidad + 1)
                    }
                  >
                    +
                  </button>
                </div>

                <strong>
                  ${Number(item.producto.precio * item.cantidad).toLocaleString(getFormattingLocale())}
                </strong>

                <button
                  type="button"
                  className="danger"
                  onClick={() => remove(usuario.id, item.producto.id)}
                >
                  {translate("Quitar")}
                </button>
              </div>
            ))}
          </div>

          <aside className="summary-card">
            <span className="eyebrow">{translate("RESUMEN DE COMPRA")}</span>

            <div className="summary-line">
              <span>{translate("Productos seleccionados")}</span>
              <strong>{cantidadSeleccionada}</strong>
            </div>

            <div className="summary-line total">
              <span>{translate("Total a pagar")}</span>
              <strong>
                ${Number(totalSeleccionado).toLocaleString(getFormattingLocale())}
              </strong>
            </div>

            <button
              type="button"
              disabled={!seleccionados.length}
              onClick={() => navigate("/checkout")}
            >
              {translate("Comprar seleccionados")}
            </button>

            <p className="cart-selection-help">
              {translate("Los productos sin marcar permanecerán guardados en tu carrito.")}
            </p>
          </aside>
        </div>
      )}
    </ClientShell>
  )
}
