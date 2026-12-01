import { getFormattingLocale } from "../../lib/locales.mjs"
import { translate } from "../../lib/i18n"
import { useEffect } from "react"
import { ErrorBox, Status } from "../../components/Ui"
import { Q_DASHBOARD } from "../../lib/queries"
import { useApi } from "../../lib/useApi"
import { DashboardSkeleton } from "../../components/skeletons"
import { useBackofficeRefresh } from "../../lib/useBackofficeRefresh"

const formatoDinero = (valor) =>
  Number(valor || 0).toLocaleString(getFormattingLocale(), {
    style: "currency",
    currency: "MXN"
  })

const formatoFecha = (fecha) =>
  fecha
    ? new Date(fecha).toLocaleString(getFormattingLocale())
    : translate("Sin fecha")

const nombreProveedor = (proveedor) => {
  switch (proveedor) {
    case "PAYPAL":
      return "PayPal"
    case "MERCADO_PAGO":
      return "Mercado Pago"
    default:
      return proveedor || translate("Sin proveedor")
  }
}

export default function AdminDashboard() {

  // ======================================
  // CONSULTAS GRAPHQL
  // ======================================

  const {
    data,
    loading,
    error,
    reload,
    refresh
  } = useApi(Q_DASHBOARD, {}, [])

  const stats = data?.dashboard

  const pedidos = data?.pedidos || []
  const pagosRecientes = data?.pagosRecientes || []

  // ======================================
  // SUBSCRIPTIONS EN TIEMPO REAL
  // ======================================

  useBackofficeRefresh(refresh, [
    "PRODUCTO",
    "CATEGORIA",
    "USUARIO",
    "PEDIDO",
    "PAGO",
    "FACTURA"
  ])

  // ======================================
  // SINCRONIZACIÓN DE RESPALDO
  // ======================================

  useEffect(() => {
    const intervalo = setInterval(() => {
      if (!document.hidden) {
        refresh()
      }
    }, 30000)

    return () => clearInterval(intervalo)
  }, [refresh])

  // ======================================
  // ESTADOS DE CARGA Y ERROR
  // ======================================

  if (loading && !data) {
    return <DashboardSkeleton />
  }

  if (!stats) {
    return (
      <ErrorBox
        message={
          error || translate("No se pudo cargar el Dashboard")
        }
        retry={reload}
      />
    )
  }

  // ======================================
  // ESTADÍSTICAS
  // ======================================

  const cards = [
    [translate("Productos"), stats.productos],
    [translate("Categorías"), stats.categorias],
    [translate("Usuarios"), stats.usuarios],
    [translate("Pedidos"), stats.pedidos],
    ["Pendientes", stats.pedidosPendientes],
    ["Pagados", stats.pedidosPagados],
    [translate("Stock bajo"), stats.stockBajo],
    ["Ventas", formatoDinero(stats.ventas)]
  ]

  // ======================================
  // INTERFAZ
  // ======================================

  return (
    <>

      {/* ENCABEZADO */}

      <div className="admin-title">
        <div>
          <span className="eyebrow">
            {translate("RESUMEN")}
          </span>

          <h1>Dashboard</h1>
        </div>

        <button
          onClick={reload}
          disabled={loading}
        >
          {loading
            ? "Actualizando..."
            : translate("Actualizar")}
        </button>
      </div>

      {/* ERROR DE ACTUALIZACIÓN */}

      {error && data && (
        <div className="state-card error-box">
          {translate("No se pudieron actualizar los datos:")}
          {" "}{translate(error)}
        </div>
      )}

      {/* TARJETAS ESTADÍSTICAS */}

      <div className="metric-grid">
        {cards.map(([label, value]) => (
          <div
            className="metric-card"
            key={label}
          >
            <span>{translate(label)}</span>
            <strong>{value}</strong>
          </div>
        ))}
      </div>

      {/* ==================================
          ÚLTIMOS PEDIDOS
      ================================== */}

      <div className="panel">
        <div className="panel-head">
          <div>
            <span className="eyebrow">
              {translate("ACTIVIDAD")}
            </span>

            <h2>{translate("Últimos pedidos")}</h2>
          </div>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>{translate("Pedido")}</th>
                <th>{translate("Cliente")}</th>
                <th>{translate("Fecha")}</th>
                <th>Total</th>
                <th>{translate("Estado")}</th>
              </tr>
            </thead>

            <tbody>
              {pedidos.slice(0, 6).map((order) => (
                <tr key={order.id}>
                  <td>{order.numeroPedido}</td>

                  <td>
                    {order.usuario?.nombre ||
                      translate("Invitado")}
                  </td>

                  <td>
                    {formatoFecha(order.fecha)}
                  </td>

                  <td>
                    {formatoDinero(order.total)}
                  </td>

                  <td>
                    <Status value={order.status} />
                  </td>
                </tr>
              ))}

              {pedidos.length === 0 && (
                <tr>
                  <td colSpan={5}>
                    {translate("No hay pedidos registrados.")}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ==================================
          FICHAS DE PAGO EN TIEMPO REAL
      ================================== */}

      <div className="panel">
        <div className="panel-head">
          <div>
            <span className="eyebrow">
              {translate("TRANSACCIONES EN TIEMPO REAL")}
            </span>

            <h2>{translate("Últimas fichas de pago")}</h2>
          </div>

          <span className="pill">
            {translate("En vivo")}
          </span>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>{translate("Pedido")}</th>
                <th>{translate("Proveedor")}</th>
                <th>{translate("Referencia")}</th>
                <th>{translate("Monto")}</th>
                <th>{translate("Fecha")}</th>
                <th>{translate("Estado")}</th>
              </tr>
            </thead>

            <tbody>
              {pagosRecientes.map((pago) => (
                <tr key={pago.id}>

                  <td>
                    <strong>
                      {pago.pedido?.numeroPedido ||
                        `#${pago.pedido?.id || pago.id}`}
                    </strong>
                  </td>

                  <td>
                    {nombreProveedor(
                      pago.proveedor
                    )}
                  </td>

                  <td>
                    {pago.referenciaExterna || "—"}
                  </td>

                  <td>
                    <strong>
                      {formatoDinero(pago.monto)}
                    </strong>
                  </td>

                  <td>
                    {formatoFecha(pago.fecha)}
                  </td>

                  <td>
                    <Status value={pago.estado} />
                  </td>

                </tr>
              ))}

              {pagosRecientes.length === 0 && (
                <tr>
                  <td colSpan={6}>
                    {translate("No hay fichas de pago registradas.")}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ==================================
          INTEGRACIONES
      ================================== */}

      <div className="integration-strip">
        <div>
          <strong>REST</strong>
          <span>PayPal / Mercado Pago</span>
          <small>{translate("Integración de pagos")}</small>
        </div>

        <div>
          <strong>SOAP</strong>
          <span>{translate("Facturación XML")}</span>
          <small>{translate("Pendiente")}</small>
        </div>

        <div>
          <strong>MCP</strong>
          <span>{translate("Asistente IA")}</span>
          <small>{translate("Pendiente")}</small>
        </div>

        <div>
          <strong>gRPC</strong>
          <span>{translate("App móvil")}</span>
          <small>{translate("Pendiente")}</small>
        </div>
      </div>

    </>
  )
}
