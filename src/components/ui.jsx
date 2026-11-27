import React, { useEffect, useState } from 'react'

/* ---------- Системные иконки (линейные) ---------- */

export function PinIcon({ size = 20, color = '#4d8bf7' }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none">
      <path
        d="M12 21s7-5.4 7-11a7 7 0 1 0-14 0c0 5.6 7 11 7 11z"
        stroke={color}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="10" r="2.6" fill={color} />
    </svg>
  )
}

export function ChevronDown({ size = 18, color = '#dbe6ff' }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none">
      <path d="M6 9.5l6 6 6-6" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function GearIcon({ size = 22 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none">
      <path
        d="M12 15.4a3.4 3.4 0 1 0 0-6.8 3.4 3.4 0 0 0 0 6.8z"
        stroke="#eaf2ff"
        strokeWidth="1.9"
      />
      <path
        d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1.03 1.56V21a2 2 0 1 1-4 0v-.11a1.7 1.7 0 0 0-1.11-1.55 1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.56-1.03H3a2 2 0 1 1 0-4h.11A1.7 1.7 0 0 0 4.66 8.9a1.7 1.7 0 0 0-.34-1.87l-.06-.06A2 2 0 1 1 7.09 4.14l.06.06a1.7 1.7 0 0 0 1.87.34H9.1a1.7 1.7 0 0 0 1.03-1.56V3a2 2 0 1 1 4 0v.11a1.7 1.7 0 0 0 1.03 1.56 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.34 1.87v.05a1.7 1.7 0 0 0 1.56 1.03H21a2 2 0 1 1 0 4h-.11A1.7 1.7 0 0 0 19.4 15z"
        stroke="#eaf2ff"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.85"
      />
    </svg>
  )
}

export function ThermometerIcon({ size = 17 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none">
      <path d="M10 13.6V5.5a2 2 0 1 1 4 0v8.1a4.6 4.6 0 1 1-4 0z" stroke="#c9d8f5" strokeWidth="1.7" />
      <circle cx="12" cy="17.2" r="1.9" fill="#c9d8f5" />
    </svg>
  )
}

export function ArrowRight({ size = 15, color = '#6fa6ff' }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none">
      <path d="M5 12h13M13 6.5l5.5 5.5L13 17.5" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function ClockIcon({ size = 22 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none">
      <circle cx="12" cy="12" r="9" stroke="#3f86f7" strokeWidth="1.9" />
      <path d="M12 7.4V12l3.2 2" stroke="#3f86f7" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  )
}

export function CalendarIcon({ size = 22 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none">
      <rect x="3.4" y="5.4" width="17.2" height="15.2" rx="3.4" stroke="#3f86f7" strokeWidth="1.9" />
      <path d="M3.8 10h16.4M8.4 3.6v3.2M15.6 3.6v3.2" stroke="#3f86f7" strokeWidth="1.9" strokeLinecap="round" />
      <circle cx="8.4" cy="14.4" r="1.15" fill="#3f86f7" />
      <circle cx="12" cy="14.4" r="1.15" fill="#3f86f7" />
      <circle cx="15.6" cy="14.4" r="1.15" fill="#3f86f7" />
    </svg>
  )
}

/* ---------- Иконки метрик ---------- */

export function DropIcon({ size = 26 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none">
      <defs>
        <linearGradient id="drop-g" x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0%" stopColor="#8fd0ff" />
          <stop offset="55%" stopColor="#3b8cf0" />
          <stop offset="100%" stopColor="#1667d6" />
        </linearGradient>
      </defs>
      <path d="M12 2.6s7.2 7.7 7.2 12A7.2 7.2 0 0 1 4.8 14.6c0-4.3 7.2-12 7.2-12z" fill="url(#drop-g)" />
      <ellipse cx="9.9" cy="14.2" rx="1.7" ry="2.4" fill="#fff" opacity="0.45" transform="rotate(-18 9.9 14.2)" />
    </svg>
  )
}

export function WindIcon({ size = 26 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none">
      <g stroke="#4d9bf5" strokeWidth="2" strokeLinecap="round">
        <path d="M3 8.4h9.8a2.9 2.9 0 1 0-2.9-2.9" />
        <path d="M3 13h13.2a2.7 2.7 0 1 1-2.7 2.7" />
        <path d="M3 17.6h5.4" />
      </g>
    </svg>
  )
}

export function GaugeIcon({ size = 26 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none">
      <path d="M3.6 17.4a9.2 9.2 0 1 1 16.8 0" stroke="#4d9bf5" strokeWidth="2" strokeLinecap="round" />
      <path d="M12 13.6l4.2-4.4" stroke="#9fc6ff" strokeWidth="2" strokeLinecap="round" />
      <circle cx="12" cy="14.2" r="1.9" fill="#4d9bf5" />
      <g stroke="#4d9bf5" strokeWidth="1.7" strokeLinecap="round" opacity="0.8">
        <path d="M4.9 13.1h1.5M17.6 13.1h1.5M6.6 8.4l1 1.1M17.4 8.4l-1 1.1" />
      </g>
    </svg>
  )
}

export function SunHorizonIcon({ size = 26 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none">
      <circle cx="12" cy="13.4" r="4.2" fill="#ffd43b" />
      <g stroke="#ffd43b" strokeWidth="1.9" strokeLinecap="round">
        <path d="M12 5.6v1.7M5.6 13.4H3.8M20.2 13.4h-1.8M7.5 8.9l1.2 1.2M16.5 8.9l-1.2 1.2" />
      </g>
      <path d="M2.6 18h18.8" stroke="#ffc531" strokeWidth="2.1" strokeLinecap="round" />
    </svg>
  )
}

/* ---------- Навигация ---------- */

export function HomeTabIcon({ size = 24, active }) {
  const c = active ? '#4d8bf7' : '#8e9cbb'
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none">
      <path d="M3.6 10.4L12 3.6l8.4 6.8V20a1 1 0 0 1-1 1h-4.9v-6.1H9.5V21H4.6a1 1 0 0 1-1-1v-9.6z" fill={active ? c : 'none'} stroke={c} strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  )
}

export function MapTabIcon({ size = 24, active }) {
  const c = active ? '#4d8bf7' : '#8e9cbb'
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none">
      <path d="M12 21.4s6.4-5.1 6.4-10.2a6.4 6.4 0 1 0-12.8 0C5.6 16.3 12 21.4 12 21.4z" stroke={c} strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx="12" cy="11" r="2.4" fill={active ? c : 'none'} stroke={c} strokeWidth="1.8" />
    </svg>
  )
}

export function ChartTabIcon({ size = 24, active }) {
  const c = active ? '#4d8bf7' : '#8e9cbb'
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none">
      <g fill={c}>
        <rect x="4" y="13" width="3.1" height="7" rx="1.2" />
        <rect x="10.4" y="8.6" width="3.1" height="11.4" rx="1.2" />
        <rect x="16.8" y="4.4" width="3.1" height="15.6" rx="1.2" />
      </g>
    </svg>
  )
}

export function StarTabIcon({ size = 24, active }) {
  const c = active ? '#4d8bf7' : '#8e9cbb'
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill={active ? c : 'none'} stroke={c} strokeWidth="1.8" strokeLinejoin="round">
      <path d="M12 3.4l2.7 5.6 6.1.9-4.4 4.3 1.05 6.1L12 17.4l-5.45 2.9L7.6 14.2 3.2 9.9l6.1-.9L12 3.4z" />
    </svg>
  )
}

export function SearchIcon({ size = 19 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none">
      <circle cx="11" cy="11" r="6.6" stroke="#9fb3d6" strokeWidth="2" />
      <path d="M16 16l4.2 4.2" stroke="#9fb3d6" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export function CloseIcon({ size = 18 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none">
      <path d="M6 6l12 12M18 6L6 18" stroke="#c9d8f5" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

/* ---------- Bottom sheet ---------- */

export function Sheet({ open, onClose, title, children, full }) {
  const [mounted, setMounted] = useState(open)
  useEffect(() => {
    if (open) setMounted(true)
    else {
      const t = setTimeout(() => setMounted(false), 260)
      return () => clearTimeout(t)
    }
  }, [open])
  if (!mounted) return null
  return (
    <div className={`sheet-root ${open ? 'is-open' : ''}`}>
      <div className="sheet-backdrop" onClick={onClose} />
      <div className={`sheet ${full ? 'sheet--full' : ''}`} role="dialog" aria-modal="true">
        <div className="sheet-grabber" />
        {title && (
          <div className="sheet-head">
            <h2>{title}</h2>
            <button className="round-btn round-btn--ghost" onClick={onClose} aria-label="Закрыть">
              <CloseIcon />
            </button>
          </div>
        )}
        <div className="sheet-body">{children}</div>
      </div>
    </div>
  )
}
