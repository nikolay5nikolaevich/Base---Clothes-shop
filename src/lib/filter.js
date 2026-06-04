export function filterProducts({ items, group, query, priceRange, size }) {
  // Готовим строку поиска один раз, чтобы не повторять в каждой итерации
  const search = query.trim().toLowerCase()

  return items.filter((product) => {
    // Фильтр по группе (категории)
    if (group && group !== 'all' && product.group !== group) {
      return false
    }

    // Фильтр по поисковому запросу (ищем в названии и типе товара)
    if (search) {
      const inName = product.name.toLowerCase().includes(search)
      const inType = product.type.toLowerCase().includes(search)
      if (!inName && !inType) {
        return false
      }
    }

    // Фильтр по диапазону цены
    if (priceRange) {
      if (product.price < priceRange.min) {
        return false
      }
      if (priceRange.max !== Infinity && product.price >= priceRange.max) {
        return false
      }
    }

    // Фильтр по размеру
    if (size && size !== 'all' && !product.sizes.includes(size)) {
      return false
    }

    return true
  })
}
