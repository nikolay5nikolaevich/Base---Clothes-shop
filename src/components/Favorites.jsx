import { useOutletContext } from 'react-router-dom'
import { products } from '../data/products'
import ProductCard from './ProductCard'

export default function Favorites() {
  const { favorites, isFavorite, openProduct, toggleFavorite } = useOutletContext()
  const favoriteProducts = products.filter((product) => favorites.includes(product.id))

  return (
    <section className="catalog-section">
      <div className="section-title">
        <p>раздел 03</p>
        <h2>Избранное</h2>
      </div>

      {favoriteProducts.length === 0 ? (
        <div className="empty-state">
          <p>Здесь пока ничего нет</p>
          <span>Нажмите ♡ на карточке товара, чтобы добавить в избранное</span>
        </div>
      ) : (
        <div className="catalog-grid">
          {favoriteProducts.map((product) => (
            <ProductCard
              isFavorite={isFavorite}
              key={product.id}
              product={product}
              toggleFavorite={toggleFavorite}
              onOpen={openProduct}
            />
          ))}
        </div>
      )}
    </section>
  )
}
