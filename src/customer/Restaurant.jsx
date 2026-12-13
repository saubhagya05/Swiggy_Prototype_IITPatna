import React, { useState } from 'react'
import { restaurantById } from '../data.js'
import { Badge, Modal, Rating, VegMark, rupee, useToast } from '../ui.jsx'
import { go, useStore } from '../store.js'

export function Stepper({ qty, onAdd, onRemove, big }) {
  if (!qty)
    return (
      <button className={'add-btn ' + (big ? 'big' : '')} onClick={onAdd}>
        ADD
      </button>
    )
  return (
    <div className={'stepper ' + (big ? 'big' : '')}>
      <button onClick={onRemove}>−</button>
      <span>{qty}</span>
      <button onClick={onAdd}>+</button>
    </div>
  )
}

export function useCartActions() {
  const [cart, setCart] = useStore('cart')
  const [conflict, setConflict] = useState(null)
  const change = (restaurantId, itemId, delta, force = false) => {
    if (!force && delta > 0 && cart.restaurantId && cart.restaurantId !== restaurantId && Object.keys(cart.items).length) {
      setConflict({ restaurantId, itemId })
      return
    }
    setCart((c) => {
      const base = c.restaurantId === restaurantId ? c.items : {}
      const q = (base[itemId] || 0) + delta
      const items = { ...base }
      if (q <= 0) delete items[itemId]
      else items[itemId] = q
      return { restaurantId: Object.keys(items).length ? restaurantId : null, items }
    })
  }
  return { cart, change, conflict, setConflict }
}

export default function Restaurant({ id }) {
  const r = restaurantById(id)
  const toast = useToast()
  const { cart, change, conflict, setConflict } = useCartActions()
  if (!r) return <div className="container empty">Restaurant not found.</div>

  const qty = (itemId) => (cart.restaurantId === r.id ? cart.items[itemId] || 0 : 0)
  const count = Object.values(cart.items).reduce((a, b) => a + b, 0)
  const cartR = restaurantById(cart.restaurantId)

  return (
    <div className="container narrow">
      <div className="crumbs">
        <a href="#/">Home</a> / <span>Patna</span> / <span>{r.area}</span> / <b>{r.name}</b>
      </div>
      <h1 className="r-title">{r.name}</h1>
      <div className="r-tabs">
        <span className="on">Order Online</span>
        <span onClick={() => toast('Dineout for regular restaurants is not part of this prototype. Try University Dineouts → IIT Patna.')}>
          Dineout
        </span>
      </div>
      <div className="r-info">
        <div className="r-info-top">
          <Rating value={r.rating} /> <b>({Math.round(r.rating * 900)}+ ratings)</b> • <b>{rupee(r.costForTwo)} for two</b>
        </div>
        <div className="r-cuis">{r.cuisines.join(', ')}</div>
        <div className="r-timeline">
          <div>
            <b>Outlet</b> <span>{r.area}</span>
          </div>
          <div>
            <b>{r.eta}</b>
          </div>
        </div>
      </div>

      <div className="menu-head">
        <span>— MENU —</span>
      </div>
      <h3 className="menu-sec">Recommended ({r.menu.length})</h3>
      <div className="menu">
        {r.menu.map((it) => (
          <div key={it.id} className="mitem">
            <div className="mitem-l">
              <div className="mitem-tags">
                <VegMark veg={it.veg} />
                {it.best && <Badge>★ Bestseller</Badge>}
              </div>
              <h4>{it.name}</h4>
              <div className="mprice">{rupee(it.price)}</div>
              <p>{it.desc}</p>
            </div>
            <div className="mitem-r">
              <div className="mimg">
                <img src={r.img} alt="" style={{ objectPosition: `${(r.menu.indexOf(it) * 33) % 100}% 50%` }} />
              </div>
              <Stepper qty={qty(it.id)} onAdd={() => change(r.id, it.id, 1)} onRemove={() => change(r.id, it.id, -1)} />
            </div>
          </div>
        ))}
      </div>

      {count > 0 && (
        <button className="cartbar" onClick={() => go('/cart')}>
          <span>
            {count} item{count > 1 ? 's' : ''} added{cartR && cartR.id !== r.id ? ` from ${cartR.name}` : ''}
          </span>
          <span>View Cart 🛍</span>
        </button>
      )}

      {conflict && (
        <Modal onClose={() => setConflict(null)} width={440}>
          <h3 className="m-title">Items already in cart</h3>
          <p className="m-text">
            Your cart contains items from {cartR?.name}. Would you like to reset your cart for adding items from {r.name}?
          </p>
          <div className="m-actions">
            <button className="btn-outline" onClick={() => setConflict(null)}>
              No
            </button>
            <button
              className="btn-green"
              onClick={() => {
                change(conflict.restaurantId, conflict.itemId, 1, true)
                setConflict(null)
              }}
            >
              Yes, start afresh
            </button>
          </div>
        </Modal>
      )}
    </div>
  )
}
