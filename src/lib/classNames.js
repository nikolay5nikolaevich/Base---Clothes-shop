// Собирает строку CSS-классов из аргументов, отбрасывая пустые и ложные значения.
// Пример: classNames('btn', isActive && 'active') -> 'btn active' или 'btn'.
export function classNames(...names) {
  return names.filter(Boolean).join(' ')
}
