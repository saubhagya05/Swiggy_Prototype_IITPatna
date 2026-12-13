import React, { useMemo, useRef, useState } from 'react'
import { ANGEL_FEE, CATEGORIES, RESTAURANTS, TOP_CHAINS, DELIVERY_GRID, USER, hostelById, restaurantById } from '../data.js'
import { Icon, Rating } from '../ui.jsx'
import { go, useStore } from '../store.js'

function Row({ title, children, scrollBy = 600 }) {
  const ref = useRef(null)
  const move = (d) => ref.current?.scrollBy({ left: d * scrollBy, behavior: 'smooth' })
  return (
    <section className="row-sec">
      <div className="row-head">
        <h2>{title}</h2>
        <div className="arrows">
          <button onClick={() => move(-1)} aria-label="Scroll left">
            <Icon.arrowL size={18} />
          </button>
          <button onClick={() => move(1)} aria-label="Scroll right">
            <Icon.arrowR size={18} />
          </button>
        </div>
      </div>
      <div className="row-scroll" ref={ref}>
        {children}
      </div>
    </section>
  )
}

export function RestaurantCard({ r, wide }) {
  return (
    <button className={'rcard ' + (wide ? 'wide' : '')} onClick={() => go('/restaurant/' + r.id)}>
      <div className="rcard-img">
        <img src={r.img} alt={r.name} loading="lazy" />
        {r.tag && <span className="rcard-tag">{r.tag}</span>}
      </div>
      <div className="rcard-body">
        <h3>{r.name}</h3>
        <div className="rcard-meta">
          <Rating value={r.rating} /> • {r.eta}
        </div>
        <div className="rcard-sub">{r.cuisines.join(', ')}</div>
        <div className="rcard-sub">{r.area}</div>
      </div>
    </button>
  )
}

export default function Home({ openUniversities }) {
  const [cat, setCat] = useState(null)
  const [sort, setSort] = useState('relevance')
  const [settings] = useStore('settings')
  const gridRef = useRef(null)

  const grid = useMemo(() => {
    let list = DELIVERY_GRID.map(restaurantById)
    if (cat) list = RESTAURANTS.filter((r) => r.cuisines.some((c) => cat.match.includes(c)))
    const mins = (r) => parseInt(r.eta)
    if (sort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating)
    if (sort === 'time') list = [...list].sort((a, b) => mins(a) - mins(b))
    if (sort === 'cost') list = [...list].sort((a, b) => a.costForTwo - b.costForTwo)
    return list
  }, [cat, sort])

  const pickCat = (c) => {
    setCat(cat?.id === c.id ? null : c)
    setTimeout(() => gridRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50)
  }

  return (
    <div className="container">
      <div className={'campus-strip ' + (settings.afterCutoff ? 'late' : '')}>
        <div className="campus-strip-l">
          <span className="strip-ico">📍</span>
          <div>
            <b>
              Delivery location detected inside IIT Patna{' '}
              <span className="strip-loc">({hostelById(settings.hostel)?.name || 'Kalam Hostel'})</span>
            </b>
            {settings.afterCutoff ? (
              <>
                <span>Riders stop at Gate 1 after 10 PM. You have two options:</span>
                <div className="strip-opts">
                  <span className="strip-opt angel">
                    😇 <b>Delivery Angel</b> (a fellow student) brings it to your hostel for <b>₹{ANGEL_FEE} extra</b>
                  </span>
                  <span className="strip-or">or</span>
                  <span className="strip-opt">
                    🚶 <b>Pick it up yourself</b> at Gate 1 for <b>free</b> (held for 15 min)
                  </span>
                </div>
              </>
            ) : (
              <span>Riders can enter campus till 10 PM, so they deliver straight to your hostel. After 10 PM, Delivery Angels take over from Gate 1.</span>
            )}
          </div>
        </div>
        <div className={'strip-clock ' + (settings.afterCutoff ? 'late' : '')}>
          <Icon.clock size={22} />
          <div>
            <b>{settings.afterCutoff ? '10:40 PM' : '8:30 PM'}</b>
            <span>{settings.afterCutoff ? 'Past the 10 PM rider cutoff' : 'Riders allowed on campus'}</span>
          </div>
        </div>
      </div>

      <Row title={`${USER.name}, what's on your mind?`} scrollBy={420}>
        {CATEGORIES.map((c) => (
          <button key={c.id} className={'cat ' + (cat?.id === c.id ? 'on' : '')} onClick={() => pickCat(c)}>
            <img src={c.img} alt="" />
            <span>{c.label}</span>
          </button>
        ))}
      </Row>
      <hr className="sep" />

      <Row title="Top restaurant chains in Patna" scrollBy={760}>
        {[...TOP_CHAINS, ...DELIVERY_GRID.filter((x) => !TOP_CHAINS.includes(x))].map((id) => (
          <RestaurantCard key={id} r={restaurantById(id)} wide />
        ))}
      </Row>
      <hr className="sep" />

      <section className="grid-sec" ref={gridRef}>
        <h2 className="big">Restaurants with online food delivery in Patna</h2>
        <div className="filters">
          <label className="sort">
            Sort By
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="relevance">Relevance (default)</option>
              <option value="time">Delivery time</option>
              <option value="rating">Rating</option>
              <option value="cost">Cost: low to high</option>
            </select>
          </label>
          {cat && (
            <button className="chip on" onClick={() => setCat(null)}>
              {cat.label} ✕
            </button>
          )}
        </div>
        <div className="rgrid">
          {grid.map((r) => (
            <RestaurantCard key={r.id} r={r} />
          ))}
        </div>
      </section>
    </div>
  )
}
