import { useNavigate, useOutletContext } from 'react-router-dom'
import { formatPrice } from '../lib/format'

export default function Cart() {
  const navigate = useNavigate()
  const { cart, removeFromCart, updateQuantity } = useOutletContext()
  const entries = Object.values(cart)
  const total = entries.reduce((sum, item) => sum + item.price * item.quantity, 0)

  if (entries.length === 0) {
    return (
      <section className="empty-cart">
        <p>Корзина</p>
        <h2>Пока пусто</h2>
        <span>Выбери товар, размер и добавь позицию в корзину для оформления через Авито.</span>
      </section>
    )
  }

  return (
    <section className="cart-page">
      <div className="cart-items">
        {entries.map((item) => (
          <article className="cart-row" key={item.cartKey}>
            <img src={item.image} alt={item.name} />
            <div>
              <p>{item.type}</p>
              <h3>{item.name}</h3>
              <span>
                Размер {item.selectedSize} · {formatPrice(item.price)}
              </span>
            </div>
            <div className="quantity">
              <button type="button" onClick={() => updateQuantity(item.cartKey, -1)}>
                -
              </button>
              <strong>{item.quantity}</strong>
              <button type="button" onClick={() => updateQuantity(item.cartKey, 1)}>
                +
              </button>
            </div>
            <button className="remove-button" type="button" onClick={() => removeFromCart(item.cartKey)}>
              Убрать
            </button>
          </article>
        ))}
      </div>

      <aside className="cart-total">
        <p>Итого</p>
        <strong>{formatPrice(total)}</strong>
        <button type="button" onClick={() => navigate('/checkout')}>
          Оформить через Авито
        </button>
        <span>Финальная цена, доставка и бронь подтверждаются в переписке.</span>
      </aside>
    </section>
  )
}
