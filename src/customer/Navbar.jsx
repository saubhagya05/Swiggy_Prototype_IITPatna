import React from 'react'
import { Logo, Icon, useToast } from '../ui.jsx'
import { useStore, go } from '../store.js'
import { CITY, USER } from '../data.js'

export default function Navbar({ route, openUniversities }) {
  const toast = useToast()
  const [cart] = useStore('cart')
  const count = Object.values(cart.items).reduce((a, b) => a + b, 0)
  const soon = (what) => toast(`${what} isn't part of this prototype.`)

  return (
    <header className="nav">
      <div className="nav-inner">
        <button className="nav-logo" onClick={() => go('/')} aria-label="Home">
          <Logo size={58} />
        </button>
        <button
          className="nav-loc"
          onClick={() => toast('City is fixed to Patna for this prototype.', { kind: 'dark' })}
          title="City is locked to Patna in the prototype"
        >
          <span className="nav-loc-tag">Other</span>
          <span className="nav-loc-text">{CITY}</span>
          <span className="nav-loc-ico">
            <Icon.lock size={15} />
          </span>
        </button>

        <nav className="nav-links">
          <button onClick={() => soon('Search')}>
            <Icon.search /> Search
          </button>
          <button onClick={() => soon('Offers')}>
            <Icon.offers /> Offers<sup className="new">NEW</sup>
          </button>
          <button onClick={() => soon('Help')}>
            <Icon.help /> Help
          </button>
          <button className={'nav-uni ' + (route.startsWith('/uni') ? 'active' : '')} onClick={openUniversities}>
            <Icon.uni /> University Dineouts<sup className="new">NEW</sup>
          </button>
          <button className={route === '/orders' ? 'active' : ''} onClick={() => go('/orders')}>
            <Icon.user /> {USER.name}
          </button>
          <button className={'nav-cart ' + (route === '/cart' ? 'active' : '')} onClick={() => go('/cart')}>
            <span className={'cart-count ' + (count ? 'has' : '')}>{count}</span> Cart
          </button>
        </nav>
      </div>
    </header>
  )
}
