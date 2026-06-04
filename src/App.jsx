import { Navigate, Route, Routes } from 'react-router-dom'
import './App.css'

import Layout from './components/Layout'
import CatalogPage from './components/CatalogPage'
import Cart from './components/Cart'
import Favorites from './components/Favorites'
import Checkout from './components/Checkout'
import HomePage from './components/HomePage'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="sneakers" element={<CatalogPage section="sneakers" />} />
        <Route path="menswear" element={<CatalogPage section="menswear" />} />
        <Route path="favorites" element={<Favorites />} />
        <Route path="cart" element={<Cart />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

export default App
