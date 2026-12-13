import React, { useEffect, useRef, useState } from 'react'
import { ToastProvider, useToast, Icon } from './ui.jsx'
import { useStore, resetDemo, openStacks, useNow, go } from './store.js'
import Navbar from './customer/Navbar.jsx'
import Home from './customer/Home.jsx'
import Restaurant from './customer/Restaurant.jsx'
import Cart from './customer/Cart.jsx'
import Payment from './customer/Payment.jsx'
import Orders from './customer/Orders.jsx'
import UniversitiesModal from './customer/UniversitiesModal.jsx'
import Dineout from './customer/Dineout.jsx'
import AngelPanel from './angel/AngelPanel.jsx'

// Minimal hash router: #/, #/restaurant/:id, #/cart, #/pay, #/orders, #/uni/iit-patna, #/angel
function useRoute() {
  const get = () => (window.location.hash.replace(/^#/, '') || '/').split('?')[0]
  const [route, setRoute] = useState(get)
  useEffect(() => {
    const on = () => {
      setRoute(get())
      window.scrollTo({ top: 0 })
    }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return route
}


function PrototypeBar({ route }) {
  const [settings, setSettings] = useStore('settings')
  const [orders] = useStore('orders')
  const now = useNow(2000)
  const pending = openStacks(orders, now).length
  const isAngel = route.startsWith('/angel')
  const lastCustomer = useRef('/')
  if (!isAngel) lastCustomer.current = route

  return (
    <div className="proto-bar">
      <div className="proto-inner">
        <div className="proto-left">
          <span className="proto-pill">PROTOTYPE</span>
          <span className="proto-text">
            Delivery Angels · front-end demo, hardcoded data saved in your browser. City is fixed to <b>Patna</b>.
          </span>
        </div>
        <div className="panel-switch" role="tablist">
          <button className={!isAngel ? 'on' : ''} onClick={() => go(lastCustomer.current)}>
            <Icon.user size={16} /> Customer panel
          </button>
          <button className={isAngel ? 'on' : ''} onClick={() => go('/angel')}>
            <Icon.walk size={16} /> Delivery Angel panel
            {pending > 0 && <span className="switch-badge">{pending}</span>}
          </button>
        </div>
        <div className="proto-right">
          <button
            className={'clock ' + (settings.afterCutoff ? 'late' : '')}
            title="Switch the demo clock"
            onClick={() => setSettings((s) => ({ ...s, afterCutoff: !s.afterCutoff }))}
          >
            <Icon.clock size={15} />
            {settings.afterCutoff ? 'Demo time 10:40 PM · after cutoff' : 'Demo time 8:30 PM · riders allowed'}
          </button>
          <button
            className="reset"
            onClick={() => {
              if (window.confirm('Reset the demo? This clears the cart, orders, bookings and Angel earnings.')) {
                resetDemo()
                go('/')
              }
            }}
          >
            Reset demo
          </button>
        </div>
      </div>
    </div>
  )
}

function Shell() {
  const route = useRoute()
  const [uniOpen, setUniOpen] = useState(false)
  const toast = useToast()
  const parts = route.split('/').filter(Boolean)

  let page
  if (parts[0] === 'angel') page = <AngelPanel />
  else if (parts[0] === 'restaurant') page = <Restaurant id={parts[1]} />
  else if (parts[0] === 'cart') page = <Cart />
  else if (parts[0] === 'pay') page = <Payment />
  else if (parts[0] === 'orders') page = <Orders />
  else if (parts[0] === 'uni') page = <Dineout />
  else page = <Home openUniversities={() => setUniOpen(true)} />

  const isAngel = parts[0] === 'angel'
  return (
    <>
      <div className="top-sticky">
        <PrototypeBar route={route} />
        {!isAngel && <Navbar route={route} openUniversities={() => setUniOpen(true)} />}
      </div>
      <main className={isAngel ? 'angel-main' : 'cust-main'}>{page}</main>
      {!isAngel && (
        <footer className="foot">
          Prototype for Swiggy Food for Thought 2.0 · IIT Patna · Not a real Swiggy product. Images and names are placeholders.
        </footer>
      )}
      {uniOpen && (
        <UniversitiesModal
          onClose={() => setUniOpen(false)}
          onPick={(u) => {
            setUniOpen(false)
            if (!u.live) toast(`Prototype: every campus opens the IIT Patna page for now (you picked ${u.name}).`, { ms: 4200 })
            go('/uni/iit-patna')
          }}
        />
      )}
    </>
  )
}

export default function App() {
  return (
    <ToastProvider>
      <Shell />
    </ToastProvider>
  )
}
