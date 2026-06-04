import { Outlet, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { products } from '../data/products'
import { useCart } from '../hooks/useCart'
import { useFavorites } from '../hooks/useFavorites'
import Nav from './Nav'
import ProductDetail from './ProductDetail'

export default function Layout() {
  const location = useLocation()
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()

  const { cart, cartCount, addToCart, updateQuantity, removeFromCart, clearCart } = useCart()
  const { favorites, favoritesCount, isFavorite, toggleFavorite } = useFavorites()

  const productId = searchParams.get('product')
  const selectedProduct = productId
    ? products.find((product) => product.id === productId) ?? null
    : null

  // Открывает товар как модалку: добавляет query-параметр ?product=id
  // и помечает запись в истории браузера флагом state.modal.
  function openProduct(product) {
    const nextParams = new URLSearchParams(location.search)
    nextParams.set('product', product.id)

    navigate(
      {
        pathname: location.pathname,
        search: `?${nextParams.toString()}`,
      },
      {
        state: { ...location.state, modal: true },
      },
    )
  }

  // Закрывает модалку товара.
  // Если модалка была открыта через navigate (state.modal === true),
  // делаем navigate(-1), чтобы кнопка «назад» в браузере тоже закрывала её.
  // Иначе просто удаляем параметр ?product из URL без добавления в историю.
  function closeProduct() {
    if (location.state?.modal) {
      navigate(-1)
      return
    }

    const nextParams = new URLSearchParams(searchParams)
    nextParams.delete('product')
    setSearchParams(nextParams, { replace: true })
  }

  const outletContext = {
    cart,
    cartCount,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    favorites,
    favoritesCount,
    isFavorite,
    toggleFavorite,
    openProduct,
  }

  return (
    <main className="store">
      <Nav cartCount={cartCount} favoritesCount={favoritesCount} />
      <Outlet context={outletContext} />
      {selectedProduct ? (
        <ProductDetail
          key={selectedProduct.id}
          product={selectedProduct}
          isFavorite={isFavorite}
          toggleFavorite={toggleFavorite}
          onAdd={addToCart}
          onClose={closeProduct}
        />
      ) : null}
    </main>
  )
}
