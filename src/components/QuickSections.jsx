import { Link } from 'react-router-dom'

export default function QuickSections({ sneakersCount, menswearCount, cartCount }) {
  return (
    <section className="quick-sections" aria-label="Разделы магазина">
      <Link to="/sneakers">
        <span>01</span>
        <strong>Кроссовки</strong>
        <small>{sneakersCount} моделей</small>
      </Link>
      <Link to="/menswear">
        <span>02</span>
        <strong>Мужская одежда</strong>
        <small>{menswearCount} позиций</small>
      </Link>
      <Link to="/cart">
        <span>03</span>
        <strong>Корзина</strong>
        <small>{cartCount} товаров</small>
      </Link>
    </section>
  )
}
