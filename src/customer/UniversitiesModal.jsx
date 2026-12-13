import React, { useMemo, useState } from 'react'
import { UNIVERSITIES } from '../data.js'
import { Icon, Modal } from '../ui.jsx'

export default function UniversitiesModal({ onClose, onPick }) {
  const [q, setQ] = useState('')
  const list = useMemo(() => {
    const s = q.trim().toLowerCase()
    return s ? UNIVERSITIES.filter((u) => (u.name + ' ' + u.city).toLowerCase().includes(s)) : UNIVERSITIES
  }, [q])

  return (
    <Modal onClose={onClose} width={560} className="uni-modal">
      <div className="uni-head">
        <div className="uni-ico">
          <Icon.uni size={26} />
        </div>
        <div>
          <h2>Does Swiggy partner with your university?</h2>
          <p className="muted">
            Find your campus for late-night <b>Delivery Angels</b> and student-only <b>Campus Dining Partners</b> on Dineout.
          </p>
        </div>
      </div>
      <div className="uni-search">
        <Icon.search size={18} />
        <input autoFocus placeholder="Search your university (IITs & NITs)" value={q} onChange={(e) => setQ(e.target.value)} />
      </div>
      <div className="uni-list">
        {list.map((u) => (
          <button key={u.id} className={'uni-row ' + (u.live ? 'live' : '')} onClick={() => onPick(u)}>
            <span className="uni-badge-ico">{u.live ? '🎓' : '🏛'}</span>
            <span className="grow">
              <b>{u.name}</b>
              <span>{u.city}</span>
            </span>
            {u.live ? <span className="badge green">Live pilot</span> : <span className="badge grey">Coming soon</span>}
          </button>
        ))}
        {!list.length && <div className="empty-block">No campus found. More are on the way.</div>}
      </div>
      <p className="uni-foot">{UNIVERSITIES.length} campuses listed · Prototype: only IIT Patna is live.</p>
    </Modal>
  )
}
