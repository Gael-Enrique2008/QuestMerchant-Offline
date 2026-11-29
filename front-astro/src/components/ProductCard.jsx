import { t, translate, isEnglish } from "../lib/i18n"
import { TiltCard } from "@/components/motion/tilt-card"

export default function ProductCard({
  product,
  onOpen,
  onToggleFavorito,
  procesandoFavorito = false
}) {
  return (
    <TiltCard
      max={8}
      glare
      className="product-tilt"
    >
      <article className="product-card">
        <button
          type="button"
          className="product-card-open"
          aria-label={`${translate("Ver detalles de")} ${translate(product.nombre)}`}
          onClick={() => onOpen(product.id)}
        />

        {onToggleFavorito && (
          <button
            type="button"
            className={`favorite-button ${
              product.esFavorito ? "is-favorite" : ""
            }`}
            onClick={() => onToggleFavorito(product)}
            disabled={procesandoFavorito}
            aria-pressed={Boolean(product.esFavorito)}
            aria-label={
              product.esFavorito
                ? `${translate("Quitar")} ${translate(product.nombre)} ${translate("de favoritos")}`
                : `${translate("Agregar")} ${translate(product.nombre)} ${translate("a favoritos")}`
            }
            title={
              product.esFavorito
                ? translate("Quitar de Me gusta")
                : translate("Agregar a Me gusta")
            }
          >
            {product.esFavorito ? "♥" : "♡"}
          </button>
        )}

        <img
          src={product.imagen || "/images/dados-arcanos.jpg"}
          alt={translate(product.nombre)}
        />

        <div className="product-meta">
          <span className="pill">
            {translate(product.categoria?.nombre) || translate("Producto")}
          </span>

          <span className={product.stock <= 5 ? "stock low" : "stock"}>
            Stock {product.stock}
          </span>
        </div>

        <h3>{translate(product.nombre)}</h3>

        <p>
          {translate(product.descripcion) || translate("Producto de Quest Merchant")}
        </p>

        <div className="product-footer">
          <strong>
            ${Number(product.precio).toLocaleString("es-MX")}
          </strong>
        </div>
      </article>
    </TiltCard>
  )
}
