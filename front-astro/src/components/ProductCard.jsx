import { t, translate as staticTranslate } from "../lib/i18n"
import { TiltCard } from "@/components/motion/tilt-card"

export default function ProductCard({
  product,
  translate = staticTranslate,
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
          aria-label={`${t("Ver detalles de", "View details of")} ${translate(product.nombre)}`}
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
                ? `${t("Quitar", "Remove")} ${translate(product.nombre)} ${t("de favoritos", "from favorites")}`
                : `${t("Agregar", "Add")} ${translate(product.nombre)} ${t("a favoritos", "to favorites")}`
            }
            title={
              product.esFavorito
                ? t('Quitar de Me gusta', 'Remove from favorites')
                : t('Agregar a Me gusta', 'Add to favorites')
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
            {translate(product.categoria?.nombre) || t('Producto', 'Product')}
          </span>

          <span className={product.stock <= 5 ? "stock low" : "stock"}>
            Stock {product.stock}
          </span>
        </div>

        <h3>{translate(product.nombre)}</h3>

        <p>
          {translate(product.descripcion) || t('Producto de Quest Merchant', 'Quest Merchant product')}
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
