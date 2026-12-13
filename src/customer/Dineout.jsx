import React, { useMemo, useState } from 'react'
import { CAMPUS, DINING_PARTNERS, OCCASIONS, TIME_SLOTS, USER } from '../data.js'
import { Confetti, Icon, Modal, PartnerImg, rupee, useToast } from '../ui.jsx'
import { go, shortId, useStore } from '../store.js'

const RESTAURANTS = DINING_PARTNERS.filter((p) => p.kind === 'restaurant')
const CANTEENS = DINING_PARTNERS.filter((p) => p.kind === 'canteen')

function nextDays() {
  const fmt = new Intl.DateTimeFormat('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })
  return Array.from({ length: 6 }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() + i)
    return i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : fmt.format(d)
  })
}

const kindLabel = (p) => (p.kind === 'canteen' ? 'On-campus canteen' : 'Near IIT Patna')

function PartnerModal({ p, onClose }) {
  const toast = useToast()
  const [, setBookings] = useStore('bookings')
  const [step, setStep] = useState('info') // info | book | done
  const days = useMemo(nextDays, [])
  const [date, setDate] = useState(days[0])
  const [time, setTime] = useState('8:00 PM')
  const [guests, setGuests] = useState(6)
  const [occasion, setOccasion] = useState(OCCASIONS[0])
  const [booking, setBooking] = useState(null)

  const confirm = () => {
    const b = { id: 'DO' + shortId(), partnerId: p.id, date, time, guests, occasion, createdAt: Date.now() }
    setBookings((bs) => [b, ...bs])
    setBooking(b)
    setStep('done')
  }

  if (step === 'done')
    return (
      <Modal onClose={onClose} width={480} className="success">
        <Confetti />
        <div className="success-ico">✓</div>
        <h2>Table booked. Congratulations!</h2>
        <p className="muted">Booking #{booking.id}</p>
        <div className="booked">
          <PartnerImg p={p} className="thumb" />
          <div>
            <b>{p.name}</b>
            <span>
              {booking.date}, {booking.time} · {booking.guests} guests
            </span>
            <span>{booking.occasion}</span>
          </div>
        </div>
        <div className="excl-box">
          <b>🎓 IIT Patna exclusive applied:</b> {p.offer}
          <span>Show your IIT Patna ID card at the {p.kind === 'canteen' ? 'counter' : 'restaurant'} to unlock it.</span>
        </div>
        <div className="m-actions">
          <button className="btn-outline" onClick={onClose}>
            Done
          </button>
          <button className="btn-orange" onClick={() => go('/orders')}>
            View my bookings
          </button>
        </div>
      </Modal>
    )

  return (
    <Modal onClose={onClose} width={1040} className="partner-modal">
      <div className="pm-crumbs">
        Home / University Dineouts / {CAMPUS.name} / <b>{p.name}</b>
      </div>
      <div className="pm-tabs">
        <span className="on">Dineout</span>
        <span>Photos</span>
        <span>Menu</span>
      </div>
      <div className="pm-card">
        <div className="pm-img">
          {p.img ? (
            <>
              <img className="pm-bg" src={p.hero} alt="" />
              <img className="pm-fg" src={p.hero} alt={p.name} />
            </>
          ) : (
            <PartnerImg p={p} className="pm-ph" />
          )}
          <span className="pm-excl">🎓 IIT Patna Exclusive</span>
          <span className="pm-kind">{kindLabel(p)}</span>
        </div>
        <div className="pm-info">
          {step === 'info' ? (
            <>
              <h2>{p.name}</h2>
              <div className="pm-loc">
                {p.km != null && <>{p.km} km from IIT Patna • </>}
                {p.area} <span className="caret">▾</span>
              </div>
              <div className="pm-meta">
                <span className="pm-rating">★ {p.rating}</span>
                <span className="muted">{p.ratings} ratings</span>
                <span className="muted">|</span>
                <span className="muted">
                  {p.cuisines} | {rupee(p.cost)} for two
                </span>
              </div>
              <div className="pm-chips">
                <span className="open">{p.open.replace('Open', '')}</span>
                <button onClick={() => toast('Directions open in Maps in the real app.')}>
                  <Icon.map size={16} /> Directions
                </button>
                <button onClick={() => toast('Calling is disabled in the prototype.')}>
                  <Icon.phone size={16} /> Call
                </button>
              </div>
              <div className="pm-deals">
                <h4>Student deals · only for IIT Patna</h4>
                {p.deals.map((d) => (
                  <div key={d.title} className="deal">
                    <span className="deal-tag">{d.tag}</span>
                    <div>
                      <b>{d.title}</b>
                      <span>{d.text}</span>
                    </div>
                  </div>
                ))}
              </div>
              <button className="btn-orange wide big" onClick={() => setStep('book')}>
                Book a table · IIT Patna exclusive
              </button>
            </>
          ) : (
            <div className="book">
              <button className="link back" onClick={() => setStep('info')}>
                ← Back
              </button>
              <h3>Book a table at {p.name}</h3>
              <div className="verify">
                <Icon.check size={16} /> {USER.name} · verified IIT Patna student (institute email, simulated)
              </div>
              <h5>Occasion</h5>
              <div className="chips">
                {OCCASIONS.map((o) => (
                  <button key={o} className={'chip ' + (o === occasion ? 'on' : '')} onClick={() => setOccasion(o)}>
                    {o}
                  </button>
                ))}
              </div>
              <h5>Date</h5>
              <div className="chips">
                {days.map((d) => (
                  <button key={d} className={'chip ' + (d === date ? 'on' : '')} onClick={() => setDate(d)}>
                    {d}
                  </button>
                ))}
              </div>
              <h5>Time</h5>
              <div className="chips">
                {TIME_SLOTS.map((t) => (
                  <button key={t} className={'chip ' + (t === time ? 'on' : '')} onClick={() => setTime(t)}>
                    {t}
                  </button>
                ))}
              </div>
              <h5>Guests</h5>
              <div className="guests">
                <button onClick={() => setGuests((g) => Math.max(2, g - 1))}>−</button>
                <b>{guests}</b>
                <button onClick={() => setGuests((g) => Math.min(30, g + 1))}>+</button>
                <span className="muted">{guests >= 6 ? 'Group deal unlocked 🎉' : 'Groups of 6+ unlock extra deals'}</span>
              </div>
              <div className="excl-box sm">
                <b>🎓 {p.offer}</b>
              </div>
              <button className="btn-orange wide big" onClick={confirm}>
                Confirm booking · {date}, {time}
              </button>
            </div>
          )}
        </div>
      </div>
    </Modal>
  )
}

function PartnerCard({ p, onOpen }) {
  return (
    <button className="do-card" onClick={() => onOpen(p)}>
      <div className="do-img">
        <PartnerImg p={p} />
        <span className="do-excl">IIT Patna Exclusive</span>
        <span className="do-rate-pill">★ {p.rating}</span>
      </div>
      <div className="do-title">
        <div className="do-title-row">
          <b>{p.name}</b>
          {p.km != null && <span className="do-km">📍 {p.km} km</span>}
        </div>
        <span>{p.note}</span>
      </div>
      <div className="do-body">
        <div className="do-l">
          <span>{p.cuisines}</span>
          <span>{p.area}</span>
        </div>
        <div className="do-r">
          <span>{rupee(p.cost)} for two</span>
          <span>{p.open}</span>
        </div>
      </div>
      <div className="do-offer">
        <span>% {p.offer}</span>
        <span>+{p.more} more</span>
      </div>
    </button>
  )
}

export default function Dineout() {
  const [open, setOpen] = useState(null)
  return (
    <div className="container">
      <div className="crumbs">
        <a href="#/">Home</a> / <span>University Dineouts</span> / <b>{CAMPUS.name}</b>
      </div>

      <div className="do-hero">
        <div className="do-hero-text">
          <span className="excl-pill">🎓 IIT Patna Exclusive</span>
          <h1>
            Explore Top Dining Out
            <br />
            Restaurants near IIT Patna
          </h1>
          <p>Student-only deals for birthdays, fests and placement parties, booked on Dineout.</p>
        </div>
        <img src="/img/dineout-hero.webp" alt="" />
      </div>

      <div className="campus-features">
        <div className="cf">
          <span>🍽</span>
          <div>
            <b>{RESTAURANTS.length} top restaurants near campus</b>
            <p>The student favourites around Bihta, with IIT Patna-only offers.</p>
          </div>
        </div>
        <div className="cf">
          <span>🏫</span>
          <div>
            <b>{CANTEENS.length} on-campus canteens</b>
            <p>Reserve a table for your group and skip the queue.</p>
          </div>
        </div>
        <div className="cf">
          <span>😇</span>
          <div>
            <b>Delivery Angels · live</b>
            <p>After 10 PM, students carry orders from Gate 1 to your hostel.</p>
          </div>
        </div>
      </div>

      <section className="row-sec">
        <div className="row-head">
          <h2 className="sm">IIT Patna's Dineout picks</h2>
        </div>
        <div className="partners-row">
          {RESTAURANTS.map((p, i) => (
            <button key={p.id} className="partner-circle" onClick={() => setOpen(p)}>
              <span className="pc-rank">#{i + 1}</span>
              <PartnerImg p={p} className="pc-img" />
              <span>{p.name}</span>
            </button>
          ))}
          <div className="pc-divider" />
          {CANTEENS.map((p) => (
            <button key={p.id} className="partner-circle" onClick={() => setOpen(p)}>
              <span className="pc-rank campus">Campus</span>
              <PartnerImg p={p} className="pc-img" />
              <span>{p.name}</span>
            </button>
          ))}
          <div className="partner-circle more">
            <span className="pc-more">+</span>
            <span>More on the way</span>
          </div>
        </div>
      </section>

      <section className="row-sec">
        <div className="row-head">
          <h2 className="sm">Famous restaurants near IIT Patna</h2>
        </div>
        <div className="do-grid">
          {RESTAURANTS.map((p) => (
            <PartnerCard key={p.id} p={p} onOpen={setOpen} />
          ))}
        </div>
      </section>

      <section className="row-sec" style={{ marginTop: 34 }}>
        <div className="row-head">
          <h2 className="sm">On-campus canteens</h2>
        </div>
        <div className="do-grid">
          {CANTEENS.map((p) => (
            <PartnerCard key={p.id} p={p} onOpen={setOpen} />
          ))}
        </div>
      </section>

      {open && <PartnerModal p={open} onClose={() => setOpen(null)} />}
    </div>
  )
}
