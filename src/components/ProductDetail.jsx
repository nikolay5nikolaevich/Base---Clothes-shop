import { useEffect, useRef, useState } from 'react'
import { classNames } from '../lib/classNames'
import { views } from '../data/catalog'
import { formatPrice } from '../lib/format'

export default function ProductDetail({ product, onAdd, onClose, isFavorite, toggleFavorite }) {
  const favorited = isFavorite(product.id)
  const [activeView, setActiveView] = useState(views[0])
  const [selectedSize, setSelectedSize] = useState(product.sizes[0])
  const [loaded, setLoaded] = useState(false)
  const [popping, setPopping] = useState(false)
  const [added, setAdded] = useState(false)
  const addedTimeoutRef = useRef(null)

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.clearTimeout(addedTimeoutRef.current)
    }
  }, [onClose])

  function handleFavoriteToggle() {
    const willFavorite = !favorited
    toggleFavorite(product.id)

    if (willFavorite) {
      setPopping(true)
    }
  }

  function handleAdd() {
    onAdd(product, selectedSize)
    setAdded(true)
    window.clearTimeout(addedTimeoutRef.current)
    addedTimeoutRef.current = window.setTimeout(() => {
      setAdded(false)
    }, 1200)
  }

  return (
    <div className="detail-backdrop" onClick={onClose}>
      <article className="detail-card" onClick={(event) => event.stopPropagation()}>
        <button className="detail-close" type="button" onClick={onClose}>
          Закрыть
        </button>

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

        <div className="detail-gallery">
          <figure className={classNames('detail-main', activeView.className, loaded && 'loaded')}>
            <img
              src={product.image}
              alt={`${product.name}: ${activeView.label.toLowerCase()}`}
              // Если картинка уже в кэше, событие onLoad может не сработать,
              // поэтому проверяем node.complete вручную.
              ref={(node) => {
                if (node && node.complete) {
                  setLoaded(true)
                }
              }}
              onLoad={() => setLoaded(true)}
            />
            <figcaption>{activeView.label}</figcaption>
          </figure>

          <div className="view-tabs" aria-label="Виды товара">
            {views.map((view) => (
              <button
                className={activeView.id === view.id ? 'selected' : ''}
                key={view.id}
                type="button"
                onClick={() => setActiveView(view)}
              >
                {view.label}
              </button>
            ))}
          </div>
        </div>

        <div className="detail-info">
          <p>{product.brand} · {product.type}</p>
          <h2>{product.name}</h2>
          <span>{product.condition}</span>
          <strong>{formatPrice(product.price)}</strong>
          {product.oldPrice ? <span className="old-price-detail">{formatPrice(product.oldPrice)}</span> : null}

          <div className="detail-block">
            <p>Размер</p>
            <div className="size-grid">
              {product.sizes.map((size) => (
                <button
                  className={selectedSize === size ? 'selected' : ''}
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="detail-block">
            <p>Описание</p>
            <span>
              Фото в карточке показано в двух кадрах: общий вид и крупная деталь.
              Наличие конкретного размера подтверждается перед оформлением в Авито.
            </span>
          </div>

          <button
            aria-live="polite"
            className={classNames('detail-add', added && 'detail-add--added')}
            type="button"
            onClick={handleAdd}
          >
            {added ? 'Добавлено ✓' : `Добавить размер ${selectedSize}`}
          </button>
        </div>
      </article>
    </div>
  )
}
