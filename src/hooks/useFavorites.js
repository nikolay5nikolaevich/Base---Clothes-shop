import { useLocalStorage } from './useLocalStorage'

export function useFavorites() {
  const [favorites, setFavorites] = useLocalStorage('base:favorites', [])

  const favoritesCount = favorites.length

  const isFavorite = (id) => favorites.includes(id)

  const toggleFavorite = (id) => {
    setFavorites((current) =>
      current.includes(id) ? current.filter((fid) => fid !== id) : [...current, id],
    )
  }

  return { favorites, favoritesCount, isFavorite, toggleFavorite }
}
