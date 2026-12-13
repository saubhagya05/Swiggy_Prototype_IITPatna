import React from 'react'
import { ANGEL_FEE, CAMPUS, HOSTELS, PLATFORM_FEE, RIDER_FEE, USER, hostelById, restaurantById } from '../data.js'
import { Icon, VegMark, rupee } from '../ui.jsx'
import { go, useStore } from '../store.js'
import { Stepper, useCartActions } from './Restaurant.jsx'

export function deliveryMode(settings) {
  if (!settings.afterCutoff) return 'rider'
  return settings.mode || 'angel'
}

export function computeBill(cart, settings) {
  const r = restaurantById(cart.restaurantId)
  if (!r) return null
  const lines = Object.entries(cart.items).map(([id, qty]) => {
    const it = r.menu.find((x) => x.id === id)
    return { id, name: it.name, price: it.price, veg: it.veg, qty }
  })
  const itemTotal = lines.reduce((s, l) => s + l.price * l.qty, 0)
  const mode = deliveryMode(settings)
  const angel = mode === 'angel' ? ANGEL_FEE : 0
  const gst = Math.round(itemTotal * 0.05)
  const total = itemTotal + RIDER_FEE + angel + PLATFORM_FEE + gst
  return { r, lines, itemTotal, angel, gst, total, mode }
}

export function BillDetails({ bill, settings }) {
  const hostel = hostelById(settings.hostel)
  return (
    <div className="bill">
      <h4>Bill Details</h4>
      <div className="bl">
        <span>Item Total</span>
        <span>{rupee(bill.itemTotal)}</span>
      </div>
      <div className="bl">
        <span>
          Delivery Fee {bill.mode === 'rider' ? `| ${hostel.km} km to ${hostel.name}` : '| rider to Gate 1'}
        </span>
        <span>{rupee(RIDER_FEE)}</span>
      </div>
      {bill.mode === 'angel' && (
        <div className="bl angel-line">
          <span>
            Delivery Angel fee <small>Gate 1 → {hostel.name}</small>
          </span>
          <span>{rupee(bill.angel)}</span>
        </div>
      )}
      {bill.mode === 'pickup' && (
        <div className="bl">
          <span>Gate 1 pickup (15-min hold)</span>
          <span className="free">FREE</span>
        </div>
      )}
      <div className="bl">
        <span>Platform fee</span>
        <span>{rupee(PLATFORM_FEE)}</span>
      </div>
      <div className="bl">
        <span>GST and Restaurant Charges</span>
        <span>{rupee(bill.gst)}</span>
      </div>
      <div className="bl total">
        <span>TO PAY</span>
        <span>{rupee(bill.total)}</span>
      </div>
    </div>
  )
}

export default function Cart() {
  const { cart, change } = useCartActions()
  const [settings, setSettings] = useStore('settings')
  const bill = computeBill(cart, settings)

  if (!bill)
    return (
      <div className="container empty-cart">
        <div className="empty-ill">🛒</div>
        <h2>Your cart is empty</h2>
        <p>You can go to the home page to view more restaurants</p>
        <button className="btn-orange" onClick={() => go('/')}>
          See restaurants near you
        </button>
      </div>
    )

  const hostel = hostelById(settings.hostel)
  const set = (patch) => setSettings((s) => ({ ...s, ...patch }))

  return (
    <div className="container checkout">
      <div className="co-left">
        <div className="co-card">
          <div className="co-step done">
            <Icon.user />
          </div>
          <div>
            <h3>
              Logged in <Icon.check size={18} />
            </h3>
            <p className="muted">
              {USER.name} | {USER.phone}
            </p>
          </div>
        </div>

        <div className="co-card">
          <div className="co-step">
            <Icon.pin />
          </div>
          <div className="grow">
            <h3>Delivery address</h3>
            <p className="muted">
              {CAMPUS.name} campus, {CAMPUS.place} <span className="tiny">(city fixed for the prototype)</span>
            </p>
            <div className="hostels">
              {HOSTELS.map((h) => (
                <button key={h.id} className={'hostel ' + (settings.hostel === h.id ? 'on' : '')} onClick={() => set({ hostel: h.id })}>
                  <Icon.home size={18} />
                  <div>
                    <b>{h.name}</b>
                    <span>{h.km} km from Gate 1</span>
                  </div>
                </button>
              ))}
            </div>
            <label className="room">
              Room no.
              <input value={settings.room} onChange={(e) => set({ room: e.target.value })} maxLength={6} />
            </label>
          </div>
        </div>

        <div className="co-card">
          <div className="co-step">
            <Icon.walk />
          </div>
          <div className="grow">
            <h3>How should it reach you?</h3>
            {settings.afterCutoff ? (
              <>
                <div className="cutoff-alert">
                  <Icon.clock size={20} />
                  <div>
                    <b>It's 10:40 PM. Riders can enter IIT Patna only till {CAMPUS.cutoff}.</b>
                    <span>
                      Your rider will drop the order at the <b>{CAMPUS.gate}</b> and leave. {hostel.name} is {hostel.km} km
                      from there.
                    </span>
                  </div>
                </div>
                <div className="modes">
                  <button className={'mode ' + (deliveryMode(settings) === 'angel' ? 'on' : '')} onClick={() => set({ mode: 'angel' })}>
                    <span className="mode-rec">Recommended</span>
                    <div className="mode-top">
                      <span className="mode-ico">😇</span>
                      <b>Send a Delivery Angel</b>
                      <span className="mode-price">{rupee(ANGEL_FEE)}</span>
                    </div>
                    <p>
                      A verified IIT Patna student picks it up at Gate 1 with an OTP and walks it to {hostel.name}. Usually 5–10
                      min after the drop.
                    </p>
                    <p className="mode-note">Fee drops to ~₹23 if another order to your hostel joins the same trip.</p>
                  </button>
                  <button className={'mode ' + (deliveryMode(settings) === 'pickup' ? 'on' : '')} onClick={() => set({ mode: 'pickup' })}>
                    <div className="mode-top">
                      <span className="mode-ico">🚶</span>
                      <b>I'll pick it up at Gate 1</b>
                      <span className="mode-price free">FREE</span>
                    </div>
                    <p>We hold your sealed bag at the Campus Point for 15 minutes. Collect it with your OTP.</p>
                  </button>
                </div>
              </>
            ) : (
              <div className="cutoff-ok">
                <Icon.check size={18} /> It's before 10 PM, so the rider delivers straight to {hostel.name}. (Switch the demo
                clock in the top bar to see the after-10 PM flow.)
              </div>
            )}
          </div>
        </div>

        <button className="btn-green wide" onClick={() => go('/pay')}>
          Proceed to pay {rupee(bill.total)}
        </button>
      </div>

      <aside className="co-right">
        <div className="co-rest" onClick={() => go('/restaurant/' + bill.r.id)}>
          <img src={bill.r.img} alt="" />
          <div>
            <b>{bill.r.name}</b>
            <span>{bill.r.area}</span>
          </div>
        </div>
        <div className="co-lines">
          {bill.lines.map((l) => (
            <div key={l.id} className="co-line">
              <VegMark veg={l.veg} />
              <span className="co-name">{l.name}</span>
              <Stepper qty={l.qty} onAdd={() => change(bill.r.id, l.id, 1)} onRemove={() => change(bill.r.id, l.id, -1)} />
              <span className="co-price">{rupee(l.price * l.qty)}</span>
            </div>
          ))}
        </div>
        <BillDetails bill={bill} settings={settings} />
      </aside>
    </div>
  )
}
