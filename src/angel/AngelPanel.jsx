import React, { useEffect, useRef, useState } from 'react'
import { CAMPUS, HOSTELS, STACK_PAY, USER, hostelById, restaurantById } from '../data.js'
import { Confetti, Icon, Logo, Modal, ding, rupee, useToast } from '../ui.jsx'
import { go, openStacks, otp, placeDemoOrder, useNow, useStore } from '../store.js'

const MY_HOSTEL = 'kalam'

// ---------- Campus map ----------
const GATE = { x: 96, y: 352 }
const JUNCTION = { x: 300, y: 236 }
const SPOTS = {
  kalam: { x: 478, y: 92 },
  aryabhatta: { x: 360, y: 76 },
  'cv-raman': { x: 520, y: 196 },
  asima: { x: 410, y: 168 },
}

function CampusMap({ target, angelAt }) {
  const t = target && SPOTS[target]
  const pos = angelAt === 'gate' ? GATE : SPOTS[angelAt] || SPOTS[MY_HOSTEL]
  return (
    <svg className="campus-map" viewBox="0 0 600 420" role="img" aria-label="IIT Patna campus map (illustrative)">
      <rect x="0" y="0" width="600" height="420" fill="#F3F1EC" />
      <path d="M0 400 H600" stroke="#D9D3C7" strokeWidth="26" />
      <text x="560" y="404" textAnchor="end" className="map-small">NH-922 · to Bihta / Patna</text>
      <rect x="22" y="18" width="556" height="364" rx="26" fill="#E5F1E0" stroke="#BFD9B4" strokeWidth="2" />
      {/* roads */}
      <path d={`M${GATE.x} ${GATE.y} C 170 350, 220 262, ${JUNCTION.x} ${JUNCTION.y}`} stroke="#fff" strokeWidth="14" fill="none" strokeLinecap="round" />
      {Object.values(SPOTS).map((s, i) => (
        <path key={i} d={`M${JUNCTION.x} ${JUNCTION.y} Q ${(JUNCTION.x + s.x) / 2} ${Math.min(JUNCTION.y, s.y) + 30}, ${s.x} ${s.y + 18}`} stroke="#fff" strokeWidth="10" fill="none" strokeLinecap="round" />
      ))}
      {/* other buildings */}
      {[
        [130, 140, 90, 46, 'Academic Block'],
        [235, 70, 80, 40, 'Library'],
        [130, 236, 70, 34, 'Canteen'],
      ].map(([x, y, w, h, l]) => (
        <g key={l}>
          <rect x={x} y={y} width={w} height={h} rx="8" fill="#D8E6D2" />
          <text x={x + w / 2} y={y + h / 2 + 4} textAnchor="middle" className="map-small">{l}</text>
        </g>
      ))}
      {/* highlighted route */}
      {t && (
        <path
          className="route"
          d={`M${GATE.x} ${GATE.y} C 170 350, 220 262, ${JUNCTION.x} ${JUNCTION.y} Q ${(JUNCTION.x + t.x) / 2} ${Math.min(JUNCTION.y, t.y) + 30}, ${t.x} ${t.y + 18}`}
          fill="none"
        />
      )}
      {t && (
        <text x="205" y="300" className="map-km">~{hostelById(target).km} km walk</text>
      )}
      {/* hostels */}
      {HOSTELS.map((h) => {
        const s = SPOTS[h.id]
        const on = h.id === target
        return (
          <g key={h.id}>
            <rect x={s.x - 42} y={s.y - 16} width="84" height="34" rx="9" fill={on ? '#FF5200' : '#fff'} stroke={on ? '#FF5200' : '#C9D8C2'} />
            <text x={s.x} y={s.y + 5} textAnchor="middle" className={'map-label ' + (on ? 'on' : '')}>
              {h.name.replace(' Hostel', '').replace(' (Girls)', '')}
            </text>
          </g>
        )
      })}
      {/* gate */}
      <g>
        <rect x={GATE.x - 66} y={GATE.y - 4} width="132" height="30" rx="8" fill="#02060C" />
        <text x={GATE.x} y={GATE.y + 15} textAnchor="middle" className="map-gate">Gate 1 · Campus Point</text>
        <text x={GATE.x + 76} y={GATE.y + 18} className="map-small">🛵 Riders stop here after 10 PM</text>
      </g>
      {/* angel */}
      <g style={{ transform: `translate(${pos.x}px, ${pos.y - 30}px)`, transition: 'transform 1.4s ease-in-out' }}>
        <circle r="15" fill="#1BA672" stroke="#fff" strokeWidth="3" />
        <text y="5" textAnchor="middle" fontSize="15">😇</text>
      </g>
    </svg>
  )
}

// ---------- Panel ----------
export default function AngelPanel() {
  const toast = useToast()
  const now = useNow(1000)
  const [orders, setOrders] = useStore('orders')
  const [angel, setAngel] = useStore('angel')
  const [notice, setNotice] = useState(null)
  const [acceptedInfo, setAcceptedInfo] = useState(null)
  const [completed, setCompleted] = useState(null)
  const [otpInputs, setOtpInputs] = useState({})
  const [otpErr, setOtpErr] = useState({})
  const [showHint, setShowHint] = useState(false)
  const firstRun = useRef(true)

  const stacks = angel.online ? openStacks(orders, now) : []
  const active = angel.active
  const activeOrders = active ? active.ids.map((id) => orders.find((o) => o.id === id)).filter(Boolean) : []
  const request = !active ? stacks[0] : null

  // "Suddenly" notify about requests this Angel hasn't seen yet
  useEffect(() => {
    if (!angel.online) return
    const keys = stacks.flatMap((s) => s.orders.map((o) => `${o.id}:${o.bump || 0}`))
    const fresh = keys.filter((k) => !(angel.seen || []).includes(k))
    if (!fresh.length) return
    const s = stacks.find((st) => st.orders.some((o) => fresh.includes(`${o.id}:${o.bump || 0}`)))
    const t = setTimeout(
      () => {
        setNotice(s)
        ding()
        setAngel((a) => ({ ...a, seen: [...new Set([...(a.seen || []), ...fresh])].slice(-200) }))
      },
      firstRun.current ? 900 : 150,
    )
    firstRun.current = false
    return () => clearTimeout(t)
  }, [stacks.map((s) => s.key + s.bump).join('|'), angel.online])

  // Notification stays until the Angel acts on it (or the request disappears)
  useEffect(() => {
    if (!request || active) setNotice(null)
  }, [request?.key, !!active])

  const accept = (stack) => {
    const n = stack.orders.length
    const pickupOtp = otp()
    const ids = stack.orders.map((o) => o.id)
    setOrders((os) =>
      os.map((o) =>
        ids.includes(o.id)
          ? { ...o, status: 'accepted', angelName: USER.name, stackSize: n, angelFeeFinal: Math.round(STACK_PAY[n] / n), acceptedAt: Date.now() }
          : o,
      ),
    )
    const act = { ids, pay: stack.pay, pickupOtp, bag: 'A-' + (100 + Math.floor(Math.random() * 900)), hostel: stack.hostel.id, acceptedAt: Date.now() }
    setAngel((a) => ({ ...a, active: act }))
    setNotice(null)
    setAcceptedInfo(act)
  }

  const reject = (stack) => {
    const ids = stack.orders.map((o) => o.id)
    setOrders((os) => os.map((o) => (ids.includes(o.id) ? { ...o, hiddenUntil: Date.now() + 7000, bump: (o.bump || 0) + 5 } : o)))
    setNotice(null)
    toast('Passed to the next Angel. If nobody accepts, the pay goes up (+₹5) and it comes back.', { ms: 4500 })
  }

  const pickedUp = () => {
    setOrders((os) => os.map((o) => (active.ids.includes(o.id) ? { ...o, status: 'picked' } : o)))
    toast('Pickup OTP verified at Gate 1. Bag ' + active.bag + ' collected.', { kind: 'green' })
  }

  const verify = (o) => {
    if ((otpInputs[o.id] || '').trim() !== o.deliveryOtp) {
      setOtpErr((e) => ({ ...e, [o.id]: 'Wrong OTP. Ask the student again.' }))
      return
    }
    setOtpErr((e) => ({ ...e, [o.id]: null }))
    const updated = orders.map((x) => (x.id === o.id ? { ...x, status: 'delivered', deliveredAt: Date.now() } : x))
    setOrders(updated)
    const left = active.ids.filter((id) => updated.find((x) => x.id === id)?.status !== 'delivered')
    if (!left.length) {
      const entry = { pay: active.pay, n: active.ids.length, hostel: active.hostel, at: Date.now() }
      setAngel((a) => ({
        ...a,
        active: null,
        earnings: (a.earnings || 0) + active.pay,
        delivered: (a.delivered || 0) + active.ids.length,
        history: [entry, ...(a.history || [])].slice(0, 20),
      }))
      setCompleted(entry)
      setOtpInputs({})
    }
  }

  const stage = !active ? null : activeOrders.every((o) => o.status === 'accepted') ? 'to_gate' : 'to_hostel'
  const target = active ? active.hostel : request ? request.hostel.id : null
  const angelAt = stage === 'to_gate' ? 'gate' : stage === 'to_hostel' ? active.hostel : MY_HOSTEL

  return (
    <div className="angel">
      <header className="a-nav">
        <div className="a-nav-inner">
          <div className="a-brand">
            <Logo size={46} />
            <div>
              <b>Delivery Angel</b>
              <span>Swiggy partner app · student edition</span>
            </div>
          </div>
          <div className="a-loc">
            <Icon.pin size={16} /> {CAMPUS.name} · {CAMPUS.gate}
          </div>
          <div className="a-right">
            <button className={'online ' + (angel.online ? 'on' : '')} onClick={() => setAngel((a) => ({ ...a, online: !a.online }))}>
              <span className="knob" /> {angel.online ? 'Online' : 'Offline'}
            </button>
            <div className="a-user">
              <div className="a-ava">{USER.name[0]}</div>
              <div>
                <b>{USER.name}</b>
                <span>Kalam Hostel · ★ 4.9</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {notice && (
        <div className="a-notice" onClick={() => setNotice(null)}>
          <div className="a-notice-ico">
            <Icon.bell size={20} />
          </div>
          <div className="a-notice-text">
            <b>New delivery near you</b>
            <span>
              Gate 1 → {notice.hostel.name} · {notice.orders.length} order{notice.orders.length > 1 ? 's' : ''} · {rupee(notice.pay)}
            </span>
            <span className="a-notice-cta">Accept or reject it on the right →</span>
          </div>
          <span className="a-notice-x">×</span>
        </div>
      )}

      <div className="a-body">
        <div className="a-left">
          <div className="a-stats">
            <div>
              <span>Today's earnings</span>
              <b>{rupee(angel.earnings || 0)}</b>
            </div>
            <div>
              <span>Deliveries</span>
              <b>{angel.delivered || 0}</b>
            </div>
            <div>
              <span>Acceptance</span>
              <b>96%</b>
            </div>
            <div>
              <span>Rating</span>
              <b>★ 4.9</b>
            </div>
          </div>
          <div className="a-map-card">
            <div className="a-map-head">
              <b>IIT Patna campus</b>
              <span className="muted">Illustrative map, not to scale</span>
            </div>
            <CampusMap target={target} angelAt={angelAt} />
          </div>
          <div className="a-history">
            <h4>Recent deliveries</h4>
            {(angel.history || []).length ? (
              angel.history.map((h, i) => (
                <div key={i} className="hist">
                  <span>
                    Gate 1 → {hostelById(h.hostel).name} · {h.n} order{h.n > 1 ? 's' : ''}
                  </span>
                  <b>+{rupee(h.pay)}</b>
                </div>
              ))
            ) : (
              <p className="muted">No deliveries yet today.</p>
            )}
          </div>
        </div>

        <div className="a-right-col">
          {!angel.online && (
            <div className="a-card idle">
              <div className="idle-ico">😴</div>
              <h3>You're offline</h3>
              <p className="muted">Go online to get delivery requests from Gate 1.</p>
              <button className="btn-orange" onClick={() => setAngel((a) => ({ ...a, online: true }))}>
                Go online
              </button>
            </div>
          )}

          {angel.online && request && (
            <div className="a-card request">
              <div className="req-top">
                <span className="live-dot" /> New delivery request
                {request.bump > 0 && <span className="bump">Pay raised +{rupee(request.bump)}</span>}
                {request.orders.length > 1 && <span className="stack-chip">Stacked · {request.orders.length} orders, one trip</span>}
              </div>
              <div className="req-row">
                <div className="req-ico store">
                  <Icon.store />
                </div>
                <div className="grow">
                  <b>Pickup: {CAMPUS.gate}</b>
                  <span>IIT Patna main gate · sealed bag from {request.restaurants.join(', ')}</span>
                </div>
                <span className="req-km">{hostelById(MY_HOSTEL).km} km</span>
              </div>
              <div className="req-line" />
              <div className="req-row">
                <div className="req-ico drop">
                  <Icon.home />
                </div>
                <div className="grow">
                  <b>Deliver to: {request.hostel.name}</b>
                  <span>{request.orders.map((o) => `${o.customer} · Room ${o.room}`).join('  |  ')}</span>
                </div>
                <span className="req-km">{request.hostel.km} km</span>
              </div>
              <div className="req-pay">
                <div>
                  <b className="money">{rupee(request.pay)}</b>
                  <span className="muted">
                    {request.orders.length > 1 ? `${request.orders.length} orders × one trip` : 'Paid when the student confirms with OTP'}
                  </span>
                </div>
                <div className="eta">
                  <span className="muted">Estimated time</span>
                  <b>5 – 10 mins</b>
                </div>
              </div>
              <button className="btn-orange wide big" onClick={() => accept(request)}>
                Accept Order
              </button>
              <button className="reject" onClick={() => reject(request)}>
                Reject
              </button>
              {stacks.length > 1 && <p className="muted center">{stacks.length - 1} more request(s) waiting for other hostels</p>}
            </div>
          )}

          {angel.online && active && (
            <div className="a-card task">
              <div className="task-head">
                <b>Active delivery</b>
                <span className="money sm">{rupee(active.pay)}</span>
              </div>
              <div className={'task-step ' + (stage === 'to_gate' ? 'now' : 'done')}>
                <div className="ts-num">{stage === 'to_gate' ? '1' : <Icon.check size={14} sw={3} />}</div>
                <div className="grow">
                  <b>Go to {CAMPUS.gate}</b>
                  <span>
                    Show Pickup OTP <b className="otp-inline">{active.pickupOtp}</b> at the desk and collect sealed bag{' '}
                    <b>{active.bag}</b>.
                  </span>
                  {stage === 'to_gate' && (
                    <button className="btn-orange" onClick={pickedUp}>
                      I've picked up the bag
                    </button>
                  )}
                </div>
              </div>
              <div className={'task-step ' + (stage === 'to_hostel' ? 'now' : '')}>
                <div className="ts-num">2</div>
                <div className="grow">
                  <b>Walk to {hostelById(active.hostel).name}</b>
                  <span>Ask each student for their 4-digit Delivery OTP to complete.</span>
                  {stage === 'to_hostel' &&
                    activeOrders.map((o) => (
                      <div key={o.id} className={'drop-row ' + (o.status === 'delivered' ? 'ok' : '')}>
                        <div className="grow">
                          <b>
                            {o.customer} · Room {o.room}
                          </b>
                          <span className="muted">
                            {restaurantById(o.restaurantId).name} · #{o.id}
                            {showHint && o.status !== 'delivered' && <em className="hint"> OTP {o.deliveryOtp}</em>}
                          </span>
                          {otpErr[o.id] && <span className="err">{otpErr[o.id]}</span>}
                        </div>
                        {o.status === 'delivered' ? (
                          <span className="delivered">✓ Delivered</span>
                        ) : (
                          <>
                            <input
                              className="otp-in"
                              placeholder="OTP"
                              maxLength={4}
                              value={otpInputs[o.id] || ''}
                              onChange={(e) => setOtpInputs((s) => ({ ...s, [o.id]: e.target.value.replace(/\D/g, '') }))}
                              onKeyDown={(e) => e.key === 'Enter' && verify(o)}
                            />
                            <button className="btn-green" onClick={() => verify(o)}>
                              Verify
                            </button>
                          </>
                        )}
                      </div>
                    ))}
                </div>
              </div>
              <label className="hint-toggle">
                <input type="checkbox" checked={showHint} onChange={(e) => setShowHint(e.target.checked)} /> Demo helper: show the
                students' OTPs (in real life the student tells you)
              </label>
            </div>
          )}

          {angel.online && !active && !request && (
            <div className="a-card idle">
              <div className="radar">
                <span />
                <span />
                <b>😇</b>
              </div>
              <h3>Looking for orders near you…</h3>
              <p className="muted">
                Place an order in the <b>Customer panel</b> (demo clock after 10 PM, choose <b>Send a Delivery Angel</b>). It will
                pop up here.
              </p>
              <div className="idle-actions">
                <button className="btn-outline" onClick={() => go('/')}>
                  Go to Customer panel
                </button>
                <button className="btn-orange" onClick={() => placeDemoOrder(MY_HOSTEL)}>
                  Simulate another student's order
                </button>
              </div>
            </div>
          )}

          {angel.online && (request || active) && (
            <button className="link sim" onClick={() => placeDemoOrder(MY_HOSTEL)}>
              + Simulate another order to Kalam Hostel (to see stacking: 1 → ₹30, 2 → ₹45, 3 → ₹55)
            </button>
          )}

          <div className="a-card rules">
            <h4>How Angels earn</h4>
            <div className="pay-table">
              <span>Orders in one trip</span>
              <span>You earn</span>
              <span>Each student pays</span>
              {[1, 2, 3].map((n) => (
                <React.Fragment key={n}>
                  <b>{n}</b>
                  <b>{rupee(STACK_PAY[n])}</b>
                  <b>~{rupee(STACK_PAY[n] / n)}</b>
                </React.Fragment>
              ))}
            </div>
            <p className="muted">No taker in 5 min? Pay rises. Rates are assumed for the prototype.</p>
          </div>
        </div>
      </div>

      {acceptedInfo && (
        <Modal onClose={() => setAcceptedInfo(null)} width={480} className="accepted">
          <div className="success-ico orange">✓</div>
          <h2>Order accepted!</h2>
          <p className="muted">Head to Gate 1 now. The rider has already dropped the bag.</p>
          <div className="otp-big">
            <span>Your Pickup OTP</span>
            <div>
              {acceptedInfo.pickupOtp.split('').map((d, i) => (
                <b key={i}>{d}</b>
              ))}
            </div>
            <small>Bag {acceptedInfo.bag}</small>
          </div>
          <ol className="instr">
            <li>Walk to the <b>{CAMPUS.gate}</b> (~{hostelById(MY_HOSTEL).km} km).</li>
            <li>Tell the desk your Pickup OTP and collect sealed bag <b>{acceptedInfo.bag}</b>.</li>
            <li>Walk it to <b>{hostelById(acceptedInfo.hostel).name}</b>. Don't open the seal.</li>
            <li>Ask the student for their Delivery OTP. You get paid once it matches.</li>
          </ol>
          <button className="btn-orange wide big" onClick={() => setAcceptedInfo(null)}>
            Got it, heading to Gate 1
          </button>
        </Modal>
      )}

      {completed && (
        <Modal onClose={() => setCompleted(null)} width={420} className="success">
          <Confetti />
          <div className="success-ico">✓</div>
          <h2>Delivered! {rupee(completed.pay)} earned</h2>
          <p className="muted">
            {completed.n} order{completed.n > 1 ? 's' : ''} to {hostelById(completed.hostel).name}. Added to today's earnings.
          </p>
          <button className="btn-green wide" onClick={() => setCompleted(null)}>
            Back to requests
          </button>
        </Modal>
      )}
    </div>
  )
}
