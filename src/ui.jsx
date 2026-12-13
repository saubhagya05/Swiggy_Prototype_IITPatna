import React, { createContext, useCallback, useContext, useEffect, useState } from 'react'

// ---------- Toasts ----------
const ToastCtx = createContext(() => {})
export const useToast = () => useContext(ToastCtx)

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const push = useCallback((text, opts = {}) => {
    const id = Math.random()
    setToasts((t) => [...t, { id, text, ...opts }])
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), opts.ms || 3200)
  }, [])
  return (
    <ToastCtx.Provider value={push}>
      {children}
      <div className="toasts">
        {toasts.map((t) => (
          <div key={t.id} className={'toast ' + (t.kind || '')}>
            {t.text}
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  )
}

// ---------- Modal ----------
export function Modal({ onClose, children, width = 520, className = '' }) {
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose?.()
    window.addEventListener('keydown', k)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', k)
      document.body.style.overflow = ''
    }
  }, [onClose])
  return (
    <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose?.()}>
      <div className={'modal ' + className} style={{ width }}>
        {onClose && (
          <button className="modal-x" onClick={onClose} aria-label="Close">
            ×
          </button>
        )}
        {children}
      </div>
    </div>
  )
}

// ---------- Small bits ----------
export const Logo = ({ size = 52 }) => (
  <img src="/img/logo.webp" alt="Swiggy" width={size} height={size} style={{ borderRadius: size * 0.22 }} />
)

export const Rating = ({ value }) => (
  <span className="rating">
    <span className="rating-dot">★</span>
    {value}
  </span>
)

export const VegMark = ({ veg }) => (
  <span className={'vegmark ' + (veg ? 'veg' : 'nonveg')}>
    <span />
  </span>
)

export const Badge = ({ children, tone = 'orange' }) => <span className={'badge ' + tone}>{children}</span>

export const rupee = (n) => '₹' + Math.round(n).toLocaleString('en-IN')

export function Confetti() {
  const bits = Array.from({ length: 36 })
  return (
    <div className="confetti" aria-hidden>
      {bits.map((_, i) => (
        <i
          key={i}
          style={{
            left: `${(i * 37) % 100}%`,
            background: ['#FF5200', '#1BA672', '#FFB800', '#3D7BFF'][i % 4],
            animationDelay: `${(i % 9) * 0.08}s`,
            transform: `rotate(${i * 23}deg)`,
          }}
        />
      ))}
    </div>
  )
}

// Short "ding" for new Angel requests (Web Audio, no files needed)
export function ding() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)()
    ;[880, 1320].forEach((f, i) => {
      const o = ctx.createOscillator()
      const g = ctx.createGain()
      o.frequency.value = f
      o.connect(g)
      g.connect(ctx.destination)
      const t = ctx.currentTime + i * 0.16
      g.gain.setValueAtTime(0.0001, t)
      g.gain.exponentialRampToValueAtTime(0.25, t + 0.02)
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3)
      o.start(t)
      o.stop(t + 0.32)
    })
  } catch {
    /* audio not allowed yet */
  }
}

// ---------- Icons ----------
const I = ({ d, size = 22, sw = 2 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
    {d}
  </svg>
)
export const Icon = {
  search: (p) => <I {...p} d={<><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></>} />,
  offers: (p) => <I {...p} d={<><circle cx="12" cy="12" r="9" /><path d="m9 15 6-6" /><circle cx="9.5" cy="9.5" r="1" /><circle cx="14.5" cy="14.5" r="1" /></>} />,
  help: (p) => <I {...p} d={<><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="3.5" /><path d="m5.6 5.6 3.9 3.9M14.5 14.5l3.9 3.9M18.4 5.6l-3.9 3.9M9.5 14.5l-3.9 3.9" /></>} />,
  user: (p) => <I {...p} d={<><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></>} />,
  cart: (p) => <I {...p} d={<><path d="M3 4h2l2.4 11.2a1.5 1.5 0 0 0 1.5 1.2h8.7a1.5 1.5 0 0 0 1.4-1.1L21 8H6.2" /><circle cx="9.5" cy="20" r="1.2" /><circle cx="17.5" cy="20" r="1.2" /></>} />,
  uni: (p) => <I {...p} d={<><path d="m2 9 10-5 10 5-10 5-10-5Z" /><path d="M6 11v5c3 2.5 9 2.5 12 0v-5" /><path d="M22 9v6" /></>} />,
  chevron: (p) => <I {...p} d={<path d="m6 9 6 6 6-6" />} />,
  arrowL: (p) => <I {...p} d={<path d="M19 12H5m6-6-6 6 6 6" />} />,
  arrowR: (p) => <I {...p} d={<path d="M5 12h14m-6-6 6 6-6 6" />} />,
  pin: (p) => <I {...p} d={<><path d="M12 21s-7-6.1-7-11.5a7 7 0 0 1 14 0C19 14.9 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></>} />,
  store: (p) => <I {...p} d={<><path d="M4 10v10h16V10" /><path d="M3 10 5 4h14l2 6c0 1.7-1.3 3-3 3s-3-1.3-3-3c0 1.7-1.3 3-3 3s-3-1.3-3-3c0 1.7-1.3 3-3 3s-3-1.3-3-3Z" /><path d="M10 20v-5h4v5" /></>} />,
  home: (p) => <I {...p} d={<><path d="m3 11 9-7 9 7" /><path d="M5 10v10h14V10" /><path d="M10 20v-6h4v6" /></>} />,
  bell: (p) => <I {...p} d={<><path d="M6 16V11a6 6 0 1 1 12 0v5l2 2H4l2-2Z" /><path d="M10 21h4" /></>} />,
  check: (p) => <I {...p} d={<path d="m5 12 5 5 9-10" />} />,
  clock: (p) => <I {...p} d={<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>} />,
  lock: (p) => <I {...p} d={<><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></>} />,
  bag: (p) => <I {...p} d={<><path d="M5 8h14l-1 13H6L5 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></>} />,
  walk: (p) => <I {...p} d={<><circle cx="13" cy="4" r="2" /><path d="m9 21 2-6 3 3v3M7 12l3-4h4l2 4 3 1M11 8l-2 6" /></>} />,
  phone: (p) => <I {...p} d={<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />} />,
  map: (p) => <I {...p} d={<><path d="m3 6 6-2 6 2 6-2v14l-6 2-6-2-6 2V6Z" /><path d="M9 4v14M15 6v14" /></>} />,
}

// Partner photo, or a styled placeholder for canteens without a photo
export function PartnerImg({ p, className = '', style }) {
  if (p.img) return <img src={p.img} alt={p.name} className={className} style={style} />
  return (
    <div className={'pimg-ph ' + className} style={{ background: `linear-gradient(135deg, ${p.tint}, #141518)`, ...style }}>
      <span>{p.emoji}</span>
      <b>{p.name}</b>
    </div>
  )
}
