'use client'
import { useState } from 'react'
import WorkCard from './WorkCard'
import style from './work.module.css'

const TABS = [
  { key: 'all', label: 'All', test: () => true },
  { key: 'product', label: 'Our products', test: (p) => (p.category || 'product') === 'product' },
  { key: 'client', label: 'Client work', test: (p) => p.category === 'client' },
  { key: 'open', label: 'Open source', test: (p) => p.open_source },
  { key: 'case_study', label: 'Case studies', test: (p) => p.category === 'case_study' },
]

export default function WorkGrid({ items }) {
  const [tab, setTab] = useState('all')
  const [limit, setLimit] = useState(9)
  const tabs = TABS.filter((t) => items.some(t.test)) // hide tabs with nothing in them
  const shown = items.filter(TABS.find((t) => t.key === tab).test)

  return (
    <>
      {tabs.length > 2 && (
        <div className={style.tabs} role='tablist'>
          {tabs.map((t) => (
            <button key={t.key} role='tab' aria-selected={tab === t.key}
              className={`${style.tab} ${tab === t.key ? style.tabOn : ''}`} onClick={() => { setTab(t.key); setLimit(9) }}>
              {t.label}
            </button>
          ))}
        </div>
      )}
      {shown.length === 0
        ? <p className={style.empty}>Nothing here yet.</p>
        : <div className={style.grid}>{shown.slice(0, limit).map((p) => <WorkCard key={p.slug || p.name} p={p} />)}</div>}
      {shown.length > limit && (
        <div className={style.more}><button className='btn2' onClick={() => setLimit(limit + 9)}>Show more</button></div>
      )}
    </>
  )
}
