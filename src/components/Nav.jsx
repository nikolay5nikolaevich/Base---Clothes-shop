import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { pages } from '../data/catalog'
import { classNames } from '../lib/classNames'

// Отслеживает рост счётчика и возвращает состояние анимации бейджа.
// Сброс анимации происходит через onAnimationEnd в разметке (stopBump).
function useBadgeBump(count) {
  const previousCountRef = useRef(count)
  const [bumping, setBumping] = useState(false)
  const [bumpKey, setBumpKey] = useState(0)

  useEffect(() => {
    if (count > previousCountRef.current) {
      setBumpKey((key) => key + 1)
      setBumping(true)
    }

    previousCountRef.current = count
  }, [count])

  function stopBump() {
    setBumping(false)
  }

  return { bumpKey, bumping, stopBump }
}

// Возвращает данные бейджа для страниц корзины и избранного.
function getBadge(pageId, cartCount, cartBump, favoritesCount, favoritesBump) {
  if (pageId === 'cart') {
    return { count: cartCount, bump: cartBump }
  }
  if (pageId === 'favorites') {
    return { count: favoritesCount, bump: favoritesBump }
  }
  return null
}

export default function Nav({ cartCount, favoritesCount }) {
  const cartBump = useBadgeBump(cartCount)
  const favoritesBump = useBadgeBump(favoritesCount)

  return (
    <header className="nav">
      <Link className="logo" to="/">
        BASE
      </Link>
      <nav aria-label="Основная навигация">
        {pages.map((item) => {
          const badge = getBadge(item.id, cartCount, cartBump, favoritesCount, favoritesBump)

          return (
            <NavLink
              className={({ isActive }) => (isActive ? 'active' : '')}
              end={item.path === '/'}
              key={item.id}
              to={item.path}
            >
              <span>{item.label}</span>
              {badge ? (
                <span
                  className={classNames('nav-badge', badge.bump.bumping && 'nav-badge--bump')}
                  key={`${item.id}-${badge.bump.bumpKey}`}
                  onAnimationEnd={badge.bump.stopBump}
                >
                  {badge.count}
                </span>
              ) : null}
            </NavLink>
          )
        })}
      </nav>
    </header>
  )
}
