import { useCallback, useEffect, useState } from 'react'
import { STACK_PAY, hostelById, restaurantById } from './data.js'

// Tiny localStorage store. Changes sync across components (custom event)
// and across browser tabs (storage event), so the Customer panel and the
// Delivery Angel panel can run side by side in two windows.
const PREFIX = 'sda:'
const EVT = 'sda-change'

export const DEFAULTS = {
  cart: { restaurantId: null, items: {} },
  orders: [],
  bookings: [],
  angel: { online: true, earnings: 0, delivered: 0, seen: [] },
  settings: { afterCutoff: true, hostel: 'kalam', room: '214' },
}

export function read(key) {
  try {
    const raw = localStorage.getItem(PREFIX + key)
    return raw ? JSON.parse(raw) : DEFAULTS[key]
  } catch {
    return DEFAULTS[key]
  }
}

export function write(key, updater) {
  const next = typeof updater === 'function' ? updater(read(key)) : updater
  localStorage.setItem(PREFIX + key, JSON.stringify(next))
  window.dispatchEvent(new CustomEvent(EVT, { detail: key }))
  return next
}

export function useStore(key) {
  const [value, setValue] = useState(() => read(key))
  useEffect(() => {
    const onLocal = (e) => e.detail === key && setValue(read(key))
    const onStorage = (e) => (e.key === null || e.key === PREFIX + key) && setValue(read(key))
    window.addEventListener(EVT, onLocal)
    window.addEventListener('storage', onStorage)
    return () => {
      window.removeEventListener(EVT, onLocal)
      window.removeEventListener('storage', onStorage)
    }
  }, [key])
  const set = useCallback((u) => write(key, u), [key])
  return [value, set]
}

export function resetDemo() {
  Object.keys(DEFAULTS).forEach((k) => localStorage.removeItem(PREFIX + k))
  Object.keys(DEFAULTS).forEach((k) => window.dispatchEvent(new CustomEvent(EVT, { detail: k })))
}

// ---- helpers ----
export const otp = () => String(Math.floor(1000 + Math.random() * 9000))
export const shortId = () => Math.random().toString(36).slice(2, 7).toUpperCase()

export function useNow(ms = 1000) {
  const [now, setNow] = useState(Date.now())
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), ms)
    return () => clearInterval(t)
  }, [ms])
  return now
}

// Orders that are waiting for a Delivery Angel, grouped by hostel (stacking).
export function openStacks(orders, now = Date.now()) {
  const waiting = orders.filter(
    (o) => o.mode === 'angel' && o.status === 'searching' && !(o.hiddenUntil && o.hiddenUntil > now),
  )
  const byHostel = {}
  waiting.forEach((o) => {
    ;(byHostel[o.hostel] ||= []).push(o)
  })
  return Object.entries(byHostel).map(([hostel, list]) => {
    const n = Math.min(list.length, 3)
    const group = list.slice(0, 3)
    const bump = Math.max(...group.map((o) => o.bump || 0))
    return {
      key: group.map((o) => o.id).join('-'),
      hostel: hostelById(hostel),
      orders: group,
      pay: STACK_PAY[n] + bump,
      bump,
      restaurants: [...new Set(group.map((o) => restaurantById(o.restaurantId)?.name))],
    }
  })
}

export function placeDemoOrder(hostel = 'kalam') {
  const names = ['Rahul', 'Ananya', 'Aditya', 'Priya', 'Karthik', 'Sneha']
  const restos = ['wow-momo', 'dominos', 'bikkgane', 'kfc']
  const rid = restos[Math.floor(Math.random() * restos.length)]
  const r = restaurantById(rid)
  const item = r.menu[0]
  const order = {
    id: 'SW' + shortId(),
    createdAt: Date.now(),
    customer: names[Math.floor(Math.random() * names.length)],
    restaurantId: rid,
    items: [{ id: item.id, name: item.name, price: item.price, qty: 1 }],
    total: item.price + 80,
    hostel,
    room: String(100 + Math.floor(Math.random() * 300)),
    mode: 'angel',
    status: 'searching',
    deliveryOtp: otp(),
    demo: true,
  }
  write('orders', (os) => [order, ...os])
  return order
}

export const go = (path) => (window.location.hash = path)
