import { formatPrice } from './format'

const CONTACT_LABELS = {
  avito: 'Авито-чат',
  phone: 'Телефон',
  telegram: 'Telegram',
}

export function buildOrderMessage(entries, customer) {
  const lines = []
  lines.push('Заказ — BASE')
  lines.push('')

  entries.forEach((item, i) => {
    lines.push(
      `${i + 1}. ${item.name} — размер ${item.selectedSize}, ${item.quantity} шт — ${formatPrice(item.price * item.quantity)}`
    )
  })

  const total = entries.reduce((sum, item) => sum + item.price * item.quantity, 0)
  lines.push('')
  lines.push(`Итого: ${formatPrice(total)}`)
  lines.push('')

  if (customer.name) lines.push(`Имя: ${customer.name}`)

  const contactLabel = CONTACT_LABELS[customer.contactType] || customer.contactType
  if (customer.contactType === 'avito' || !customer.contactValue) {
    lines.push(`Связь: ${contactLabel}`)
  } else {
    lines.push(`Связь: ${contactLabel} — ${customer.contactValue}`)
  }

  if (customer.comment) lines.push(`Комментарий: ${customer.comment}`)

  return lines.join('\n')
}
