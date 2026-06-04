import ProductCard from './ProductCard'

export default function ProductSection({ items, onOpen, isFavorite, toggleFavorite }) {
  return (
    <div className="catalog-grid">
      {items.map((product, index) => (
        <ProductCard
          featured={index === 0 || index === 5}
          isFavorite={isFavorite}
          key={product.id}
          product={product}
          toggleFavorite={toggleFavorite}
          onOpen={onOpen}
        />
      ))}
    </div>
  )
}
