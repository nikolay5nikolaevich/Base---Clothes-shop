import { useLocalStorage } from './useLocalStorage'

export function useCart() {
  const [cart, setCart] = useLocalStorage('base:cart', {})

  const cartCount = Object.values(cart).reduce((sum, item) => sum + item.quantity, 0)

  const addToCart = (product, selectedSize = product.sizes[0]) => {
    const cartKey = `${product.id}-${selectedSize}`

    setCart((current) => ({
      ...current,
      [cartKey]: {
        ...product,
        cartKey,
        selectedSize,
        quantity: (current[cartKey]?.quantity || 0) + 1,
      },
    }))
  }

  const updateQuantity = (cartKey, change) => {
    setCart((current) => {
      const item = current[cartKey]

      if (!item) {
        return current
      }

      const nextQuantity = item.quantity + change
      const nextCart = { ...current }

      if (nextQuantity <= 0) {
        delete nextCart[cartKey]
        return nextCart
      }

      nextCart[cartKey] = { ...item, quantity: nextQuantity }
      return nextCart
    })
  }

  const removeFromCart = (cartKey) => {
    setCart((current) => {
      const nextCart = { ...current }
      delete nextCart[cartKey]
      return nextCart
    })
  }

  const clearCart = () => {
    setCart({})
  }

  return { cart, cartCount, addToCart, updateQuantity, removeFromCart, clearCart }
}
