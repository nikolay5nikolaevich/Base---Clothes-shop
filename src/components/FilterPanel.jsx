import { pricePresets } from '../data/catalog'

export default function FilterPanel({ items, pricePresetId, onPrice, size, onSize }) {
  const sizes = [...new Set(items.flatMap((p) => p.sizes))].sort()

  return (
    <div className="filter-panel">
      <div className="filter-group" role="group" aria-label="Фильтр по цене">
        <span>Цена</span>
        {pricePresets.map((preset) => (
          <button
            aria-pressed={pricePresetId === preset.id}
            className={preset.id === pricePresetId ? 'selected' : ''}
            key={preset.id}
            type="button"
            onClick={() => onPrice(preset.id)}
          >
            {preset.label}
          </button>
        ))}
      </div>

      <div className="filter-group" role="group" aria-label="Фильтр по размеру">
        <span>Размер</span>
        <button
          aria-pressed={size === 'all'}
          className={size === 'all' ? 'selected' : ''}
          type="button"
          onClick={() => onSize('all')}
        >
          Все
        </button>
        {sizes.map((s) => (
          <button
            aria-pressed={size === s}
            className={size === s ? 'selected' : ''}
            key={s}
            type="button"
            onClick={() => onSize(s)}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  )
}
