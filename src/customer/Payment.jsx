import React, { useState } from 'react'
import { CAMPUS, USER, hostelById } from '../data.js'
import { Confetti, Icon, Modal, rupee } from '../ui.jsx'
import { go, otp, shortId, useStore, write } from '../store.js'
import { BillDetails, computeBill } from './Cart.jsx'

const METHODS = [
  { group: 'UPI', items: [{ id: 'gpay', label: 'Google Pay UPI', ico: '🟢' }, { id: 'phonepe', label: 'PhonePe UPI', ico: '🟣' }, { id: 'paytm', label: 'Paytm UPI', ico: '🔵' }] },
  { group: 'Wallets', items: [{ id: 'swiggy-money', label: 'Swiggy Money (demo balance ₹2,000)', ico: '🟠' }] },
  { group: 'Pay on Delivery', items: [{ id: 'cod', label: 'Cash on delivery', ico: '💵', disabled: 'Not available for Gate 1 / Angel deliveries' }] },
]

export default function Payment() {
  const [cart, setCart] = useStore('cart')
  const [settings] = useStore('settings')
  const [method, setMethod] = useState('gpay')
  const [stage, setStage] = useState(null) // 'paying' | order
  const bill = computeBill(cart, settings)

  if (!bill && !stage) {
    go('/cart')
    return null
  }

  const pay = () => {
    setStage('paying')
    setTimeout(() => {
      const mode = bill.mode
      const order = {
        id: 'SW' + shortId(),
        createdAt: Date.now(),
        customer: USER.name,
        mine: true,
        restaurantId: bill.r.id,
        items: bill.lines.map(({ id, name, price, qty }) => ({ id, name, price, qty })),
        total: bill.total,
        angelFee: bill.angel,
        hostel: settings.hostel,
        room: settings.room,
        mode,
        status: mode === 'angel' ? 'searching' : mode === 'pickup' ? 'at_gate' : 'on_the_way',
        deliveryOtp: otp(),
        pickupOtp: mode === 'pickup' ? otp() : null,
        method,
      }
      write('orders', (os) => [order, ...os])
      setCart({ restaurantId: null, items: {} })
      setStage(order)
    }, 1700)
  }

  const order = typeof stage === 'object' ? stage : null
  const hostel = hostelById(order?.hostel || settings.hostel)

  return (
    <div className="container checkout">
      <div className="co-left">
        <div className="fake-pay-note">
          <Icon.lock size={16} /> Simulated payment. No money moves and nothing is sent anywhere.
        </div>
        <h2 className="pay-title">Payment Options</h2>
        {METHODS.map((g) => (
          <div key={g.group} className="pay-group">
            <h4>{g.group}</h4>
            {g.items.map((m) => (
              <label key={m.id} className={'pay-opt ' + (m.disabled ? 'disabled' : '') + (method === m.id ? ' on' : '')}>
                <input type="radio" name="pay" disabled={!!m.disabled} checked={method === m.id} onChange={() => setMethod(m.id)} />
                <span className="pay-ico">{m.ico}</span>
                <span className="grow">
                  {m.label}
                  {m.disabled && <small>{m.disabled}</small>}
                </span>
              </label>
            ))}
          </div>
        ))}
        {bill && (
          <button className="btn-green wide" onClick={pay}>
            Pay {rupee(bill.total)}
          </button>
        )}
      </div>
      <aside className="co-right">
        {bill && (
          <>
            <div className="co-rest">
              <img src={bill.r.img} alt="" />
              <div>
                <b>{bill.r.name}</b>
                <span>
                  {bill.lines.reduce((a, l) => a + l.qty, 0)} items · deliver to {hostel.name}
                </span>
              </div>
            </div>
            <BillDetails bill={bill} settings={settings} />
          </>
        )}
      </aside>

      {stage === 'paying' && (
        <Modal width={380}>
          <div className="paying">
            <div className="spinner" />
            <h3>Processing payment…</h3>
            <p className="muted">Waiting for your UPI app (simulated)</p>
          </div>
        </Modal>
      )}

      {order && (
        <Modal onClose={() => go('/orders')} width={520} className="success">
          <Confetti />
          <div className="success-ico">✓</div>
          <h2>Congratulations! Your order is placed</h2>
          <p className="muted">
            Order #{order.id} · {rupee(order.total)} paid
          </p>
          {order.mode === 'angel' && (
            <div className="next-steps">
              <h4>What happens next</h4>
              <ol>
                <li>The rider drops your sealed bag at the {CAMPUS.gate} and leaves.</li>
                <li>A Delivery Angel nearby accepts and walks it to {hostel.name}.</li>
                <li>
                  Share your Delivery OTP <b className="otp-inline">{order.deliveryOtp}</b> only when you get your food.
                </li>
              </ol>
            </div>
          )}
          {order.mode === 'pickup' && (
            <div className="next-steps">
              <h4>Pick it up at Gate 1</h4>
              <p>
                Your sealed bag will wait at the {CAMPUS.gate} for 15 minutes. Show pickup OTP{' '}
                <b className="otp-inline">{order.pickupOtp}</b> at the desk.
              </p>
            </div>
          )}
          {order.mode === 'rider' && (
            <div className="next-steps">
              <p>The rider is on the way to {hostel.name}. Share OTP <b className="otp-inline">{order.deliveryOtp}</b> at delivery.</p>
            </div>
          )}
          <div className="track-center">
            <button className="btn-orange" onClick={() => go('/orders')}>
              Track order
            </button>
          </div>
          {order.mode === 'angel' && (
            <p className="pov-note">
              <b>Demo:</b> to see the Delivery Angel's point of view, switch to the <b>Delivery Angel panel</b> in the top bar.
            </p>
          )}
        </Modal>
      )}
    </div>
  )
}
