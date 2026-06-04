import { useState } from 'react'
import { useNavigate, useOutletContext } from 'react-router-dom'
import { AVITO_PROFILE_URL } from '../data/products'
import { formatPrice } from '../lib/format'
import { buildOrderMessage } from '../lib/order'

export default function Checkout() {
  const navigate = useNavigate()
  const { cart, clearCart } = useOutletContext()
  const entries = Object.values(cart)

  const [name, setName] = useState('')
  const [contactType, setContactType] = useState('avito')
  const [contactValue, setContactValue] = useState('')
  const [comment, setComment] = useState('')
  const [message, setMessage] = useState('')
  // Статус копирования: 'idle' | 'done' | 'error'
  const [copyStatus, setCopyStatus] = useState('idle')

  if (entries.length === 0) {
    return (
      <section className="empty-state">
        <h2>Корзина пуста</h2>
        <p>Добавьте товары в корзину, чтобы оформить заказ.</p>
        <button type="button" onClick={() => navigate('/sneakers')}>
          В каталог
        </button>
      </section>
    )
  }

  const total = entries.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const contactPlaceholder =
    contactType === 'phone' ? 'Номер телефона' : '@username или ссылка'

  function handleBuild() {
    setMessage(buildOrderMessage(entries, { name, contactType, contactValue, comment }))
    setCopyStatus('idle')
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(message)
      setCopyStatus('done')
    } catch {
      setCopyStatus('error')
    }
  }

  function getCopyLabel() {
    if (copyStatus === 'done') return 'Скопировано'
    if (copyStatus === 'error') return 'Не удалось — выделите вручную'
    return 'Скопировать'
  }

  function handleOpenAvito() {
    window.open(AVITO_PROFILE_URL, '_blank', 'noopener')
  }

  function handleClearCart() {
    clearCart()
    setMessage('')
  }

  return (
    <section className="checkout-page">
      <div className="checkout-summary">
        <h2>Оформление заказа</h2>
        <ul className="checkout-items">
          {entries.map((item) => (
            <li key={item.cartKey}>
              {item.name} — размер {item.selectedSize}, {item.quantity} шт —{' '}
              {formatPrice(item.price * item.quantity)}
            </li>
          ))}
        </ul>
        <p className="checkout-total">Итого: {formatPrice(total)}</p>
      </div>

      <form className="checkout-form" onSubmit={(event) => event.preventDefault()}>
        <div className="checkout-field">
          <label htmlFor="checkout-name">Имя</label>
          <input
            id="checkout-name"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Как к вам обращаться"
          />
        </div>

        <fieldset className="checkout-field checkout-contact-type">
          <legend>Способ связи</legend>
          <label>
            <input
              type="radio"
              name="contact"
              value="avito"
              checked={contactType === 'avito'}
              onChange={() => setContactType('avito')}
            />
            Авито-чат
          </label>
          <label>
            <input
              type="radio"
              name="contact"
              value="phone"
              checked={contactType === 'phone'}
              onChange={() => setContactType('phone')}
            />
            Телефон
          </label>
          <label>
            <input
              type="radio"
              name="contact"
              value="telegram"
              checked={contactType === 'telegram'}
              onChange={() => setContactType('telegram')}
            />
            Telegram
          </label>
        </fieldset>

        {contactType !== 'avito' && (
          <div className="checkout-field">
            <label htmlFor="checkout-contact">Контакт</label>
            <input
              id="checkout-contact"
              type="text"
              value={contactValue}
              onChange={(event) => setContactValue(event.target.value)}
              placeholder={contactPlaceholder}
            />
          </div>
        )}

        <div className="checkout-field">
          <label htmlFor="checkout-comment">Комментарий</label>
          <textarea
            id="checkout-comment"
            value={comment}
            onChange={(event) => setComment(event.target.value)}
            placeholder="Пожелания, вопросы — опционально"
            rows={3}
          />
        </div>

        <button type="button" className="checkout-build-btn" onClick={handleBuild}>
          Собрать заказ
        </button>
      </form>

      {message && (
        <div className="checkout-result">
          <textarea
            className="checkout-message"
            readOnly
            value={message}
            aria-label="Текст заказа"
            rows={10}
          />
          <div className="checkout-result-actions">
            <button type="button" onClick={handleCopy}>
              {getCopyLabel()}
            </button>
            <button type="button" onClick={handleOpenAvito}>
              Открыть Авито
            </button>
            <button type="button" onClick={handleClearCart}>
              Очистить корзину
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
