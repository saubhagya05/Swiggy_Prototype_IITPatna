import React, { useState } from 'react'
import { ANGEL_FEE, CAMPUS, DINING_PARTNERS, USER, hostelById, restaurantById } from '../data.js'
import { Icon, PartnerImg, rupee } from '../ui.jsx'
import { go, useNow, useStore } from '../store.js'

function steps(o) {
  const h = hostelById(o.hostel)
  if (o.mode === 'angel')
    return [
      ['Order placed', true],
      [`Rider dropped it at ${CAMPUS.gate}`, true],
      ['Delivery Angel accepted', ['accepted', 'picked', 'delivered'].includes(o.status)],
      ['Angel picked it up from Gate 1 (OTP verified)', ['picked', 'delivered'].includes(o.status)],
      [`Delivered to ${h.name}`, o.status === 'delivered'],
    ]
  if (o.mode === 'pickup')
    return [
      ['Order placed', true],
      [`Waiting at ${CAMPUS.gate}`, true],
      ['Collected by you', o.status === 'collected'],
    ]
  return [
    ['Order placed', true],
    ['Rider on the way to your hostel', true],
    ['Delivered', o.status === 'delivered'],
  ]
}

function OrderCard({ o, now, setOrders }) {
  const r = restaurantById(o.restaurantId)
  const h = hostelById(o.hostel)
  const st = steps(o)
  const holdLeft = Math.max(0, 15 * 60 * 1000 - (now - o.createdAt))
  const mmss = `${String(Math.floor(holdLeft / 60000)).padStart(2, '0')}:${String(Math.floor((holdLeft % 60000) / 1000)).padStart(2, '0')}`
  const done = ['delivered', 'collected'].includes(o.status)
  const mark = (status) => setOrders((os) => os.map((x) => (x.id === o.id ? { ...x, status } : x)))

  return (
    <div className="ocard">
      <div className="ocard-head">
        <img src={r.img} alt="" />
        <div className="grow">
          <b>{r.name}</b>
          <span className="muted">
            #{o.id} · {new Date(o.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} · {rupee(o.total)}
          </span>
          <span className="muted">{o.items.map((i) => `${i.name} × ${i.qty}`).join(', ')}</span>
        </div>
        <span className={'mode-chip ' + o.mode}>
          {o.mode === 'angel' ? '😇 Delivery Angel' : o.mode === 'pickup' ? '🚶 Gate 1 pickup' : '🛵 Rider'}
        </span>
      </div>

      <div className="ocard-body">
        <ol className="track">
          {st.map(([label, ok], i) => (
            <li key={i} className={ok ? 'ok' : st.findIndex((s) => !s[1]) === i ? 'now' : ''}>
              <span className="dot">{ok ? <Icon.check size={12} sw={3} /> : ''}</span>
              {label}
            </li>
          ))}
        </ol>

        <div className="ocard-side">
          {o.mode === 'angel' && !done && (
            <div className="otp-box">
              <span>Delivery OTP</span>
              <b>{o.deliveryOtp}</b>
              <small>Share with your Angel only after you receive the bag.</small>
            </div>
          )}
          {o.mode === 'angel' && o.status === 'searching' && (
            <div className="searching">
              <span className="pulse" /> Finding a Delivery Angel near {CAMPUS.gate}…
            </div>
          )}
          {o.mode === 'angel' && ['accepted', 'picked'].includes(o.status) && (
            <div className="angel-info">
              <div className="angel-ava">😇</div>
              <div>
                <b>{o.angelName || USER.name}</b> is your Delivery Angel
                <span className="muted">Verified IIT Patna student · ★ 4.9</span>
              </div>
            </div>
          )}
          {o.mode === 'angel' && o.stackSize > 1 && (
            <div className="stack-note">
              Stacked with {o.stackSize - 1} other order{o.stackSize > 2 ? 's' : ''} to {h.name}: your Angel fee dropped from{' '}
              {rupee(ANGEL_FEE)} to {rupee(o.angelFeeFinal)}. {rupee(ANGEL_FEE - o.angelFeeFinal)} refunded.
            </div>
          )}
          {o.mode === 'pickup' && !done && (
            <>
              <div className="otp-box">
                <span>Pickup OTP · Gate 1</span>
                <b>{o.pickupOtp}</b>
                <small>Held for {mmss} more</small>
              </div>
              <button className="btn-outline sm" onClick={() => mark('collected')}>
                Mark as collected (demo)
              </button>
            </>
          )}
          {o.mode === 'rider' && !done && (
            <button className="btn-outline sm" onClick={() => mark('delivered')}>
              Mark as delivered (demo)
            </button>
          )}
          {done && <div className="done-note">✓ Enjoy your meal!</div>}
        </div>
      </div>
    </div>
  )
}

export default function Orders() {
  const [orders, setOrders] = useStore('orders')
  const [bookings] = useStore('bookings')
  const [tab, setTab] = useState('orders')
  const now = useNow(1000)
  const mine = orders.filter((o) => o.mine)

  return (
    <div className="container narrow">
      <div className="acct-head">
        <div>
          <h1>{USER.name}</h1>
          <span className="muted">{USER.phone} · IIT Patna</span>
        </div>
      </div>
      <div className="acct-tabs">
        <button className={tab === 'orders' ? 'on' : ''} onClick={() => setTab('orders')}>
          Orders ({mine.length})
        </button>
        <button className={tab === 'bookings' ? 'on' : ''} onClick={() => setTab('bookings')}>
          Table bookings ({bookings.length})
        </button>
      </div>

      {tab === 'orders' &&
        (mine.length ? (
          mine.map((o) => <OrderCard key={o.id} o={o} now={now} setOrders={setOrders} />)
        ) : (
          <div className="empty-block">
            No orders yet.{' '}
            <button className="link" onClick={() => go('/')}>
              Order something
            </button>
          </div>
        ))}

      {tab === 'bookings' &&
        (bookings.length ? (
          bookings.map((b) => {
            const p = DINING_PARTNERS.find((x) => x.id === b.partnerId)
            if (!p) return null
            return (
              <div key={b.id} className="ocard">
                <div className="ocard-head">
                  <PartnerImg p={p} className="thumb" />
                  <div className="grow">
                    <b>{p.name}</b>
                    <span className="muted">
                      #{b.id} · {b.date}, {b.time} · {b.guests} guests · {b.occasion}
                    </span>
                    <span className="excl-inline">IIT Patna exclusive: {p.offer}</span>
                  </div>
                  <span className="mode-chip angel">Confirmed</span>
                </div>
              </div>
            )
          })
        ) : (
          <div className="empty-block">
            No table bookings yet. Open <b>University Dineouts → IIT Patna</b> to book a table.
          </div>
        ))}
    </div>
  )
}
