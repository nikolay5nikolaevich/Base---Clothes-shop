import { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { filters, pricePresets } from '../data/catalog'
import { products } from '../data/products'
import { filterProducts } from '../lib/filter'
import SearchBar from './SearchBar'
import FilterPanel from './FilterPanel'
import ProductSection from './ProductSection'

const sectionCopy = {
  sneakers: { title: 'Кроссовки', note: 'раздел 01' },
  menswear: { title: 'Мужская одежда', note: 'раздел 02' },
}

export default function CatalogPage({ section }) {
  const { isFavorite, openProduct, toggleFavorite } = useOutletContext()
  const [group, setGroup] = useState('all')
  const [query, setQuery] = useState('')
  const [pricePresetId, setPricePresetId] = useState('all')
  const [size, setSize] = useState('all')

  const items = products.filter((product) => product.section === section)
  const priceRange = pricePresets.find((preset) => preset.id === pricePresetId)
  const result = filterProducts({ items, group, query, priceRange, size })
  const copy = sectionCopy[section]

  return (
    <section className="catalog-section">
      <div className="section-title">
        <p>{copy.note}</p>
        <h2>{copy.title}</h2>
      </div>

      <div className="filter-row" aria-label={`Фильтры: ${copy.title}`}>
        {filters[section].map((filterItem) => (
          <button
            aria-pressed={group === filterItem.id}
            className={group === filterItem.id ? 'selected' : ''}
            key={filterItem.id}
            type="button"
            onClick={() => setGroup(filterItem.id)}
          >
            {filterItem.label}
          </button>
        ))}
      </div>

      <SearchBar value={query} onChange={setQuery} />
      <FilterPanel items={items} pricePresetId={pricePresetId} onPrice={setPricePresetId} size={size} onSize={setSize} />

      {result.length === 0 ? (
        <div className="empty-state">
          <p>Ничего не найдено</p>
          <span>Измените поиск или сбросьте фильтры</span>
        </div>
      ) : (
        <ProductSection items={result} onOpen={openProduct} isFavorite={isFavorite} toggleFavorite={toggleFavorite} />
      )}
    </section>
  )
}
