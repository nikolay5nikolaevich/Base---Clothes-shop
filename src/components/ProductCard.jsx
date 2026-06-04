import { useState } from 'react'
import { classNames } from '../lib/classNames'
import { formatPrice, formatSizes } from '../lib/format'

export default function ProductCard({ product, onOpen, featured = false, isFavorite, toggleFavorite }) {
  const favorited = isFavorite(product.id)
  const [loaded, setLoaded] = useState(false)
  const [popping, setPopping] = useState(false)

  function handleFavoriteToggle(event) {
    event.stopPropagation()

    const willFavorite = !favorited
    toggleFavorite(product.id)

    if (willFavorite) {
      setPopping(true)
    }
  }

  function handleKeyDown(event) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onOpen(product)
    }
  }

  return (
    <article
      className={classNames('product-card', featured && 'featured')}
      onClick={() => onOpen(product)}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
    >
      <figure className={classNames('product-photo', loaded && 'loaded')}>
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          // Если картинка уже в кэше, событие onLoad может не сработать,
          // поэтому проверяем node.complete вручную.
          ref={(node) => {
            if (node && node.complete) {
              setLoaded(true)
            }
          }}
          onLoad={() => setLoaded(true)}
        />
        <figcaption>{product.condition}</figcaption>
        <button
          aria-label={favorited ? 'Убрать из избранного' : 'В избранное'}
          aria-pressed={favorited}
          className={classNames('fav-btn', favorited && 'active', popping && 'fav-btn--pop')}
          type="button"
          onAnimationEnd={() => setPopping(false)}
          onClick={handleFavoriteToggle}
        >
          {favorited ? '♥' : '♡'}
        </button>
      </figure>

      <div className="product-copy">
        <div>
          <span>{product.brand} · {product.type}</span>
          <h3>{product.name}</h3>
        </div>
        <dl>
          <div>
            <dt>Размер</dt>
            <dd>{formatSizes(product.sizes)}</dd>
          </div>
          <div>
            <dt>Цена</dt>
            <dd>
              {formatPrice(product.price)}
              {product.oldPrice ? <s className="old-price">{formatPrice(product.oldPrice)}</s> : null}
            </dd>
          </div>
        </dl>
      </div>

      <button
        className="plain-button"
        type="button"
        onClick={(event) => {
          event.stopPropagation()
          onOpen(product)
        }}
      >
        Смотреть
      </button>
    </article>
  )
}
