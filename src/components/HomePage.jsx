import { useOutletContext } from 'react-router-dom'
import { products } from '../data/products'
import Hero from './Hero'
import ProductSection from './ProductSection'
import QuickSections from './QuickSections'

export default function HomePage() {
  const { cartCount, isFavorite, openProduct, toggleFavorite } = useOutletContext()

  const sneakers = products.filter((product) => product.section === 'sneakers')
  const menswear = products.filter((product) => product.section === 'menswear')

  return (
    <>
      <Hero />

      <QuickSections
        sneakersCount={sneakers.length}
        menswearCount={menswear.length}
        cartCount={cartCount}
      />

      <section className="catalog-section">
        <div className="section-title">
          <p>подборка</p>
          <h2>Новые позиции</h2>
        </div>
        <ProductSection
          items={[...sneakers.slice(0, 4), ...menswear.slice(0, 4)]}
          onOpen={openProduct}
          isFavorite={isFavorite}
          toggleFavorite={toggleFavorite}
        />
      </section>
    </>
  )
}
