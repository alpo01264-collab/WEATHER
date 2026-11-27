import React from 'react'

/* ------------------------------------------------------------------
   Глянцевые SVG-иконки погоды в стиле макета.
   Облако собирается из пересекающихся фигур с единым userSpaceOnUse
   градиентом — так получается мягкая «3D»-форма без артефактов пути.
   ------------------------------------------------------------------ */

function CloudDefs({ id }) {
  return (
    <defs>
      <linearGradient id={`${id}-cloud`} gradientUnits="userSpaceOnUse" x1="14" y1="13" x2="50" y2="48">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="45%" stopColor="#f2f7ff" />
        <stop offset="100%" stopColor="#a8c1e6" />
      </linearGradient>
      <radialGradient id={`${id}-hi`} cx="0.4" cy="0.3" r="0.7">
        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
      </radialGradient>
      <filter id={`${id}-glow`} x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="3" />
      </filter>
    </defs>
  )
}

function CloudBody({ id, fill, highlight = true, opacity = 1 }) {
  return (
    <g opacity={opacity}>
      <g fill={fill || `url(#${id}-cloud)`}>
        <circle cx="21" cy="31" r="11" />
        <circle cx="34.5" cy="26" r="12.5" />
        <circle cx="47" cy="32" r="10" />
        <rect x="11" y="29" width="46" height="17" rx="8.5" />
      </g>
      {highlight && <ellipse cx="31" cy="21.5" rx="6.5" ry="4.2" fill="#ffffff" opacity="0.45" />}
    </g>
  )
}

function MoonCrescent({ id, x = 0, y = 0, scale = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path
        d="M40 8a18 18 0 1 0 0 28 15 15 0 0 1 0-28z"
        fill={`url(#${id}-moon)`}
        filter={`url(#${id}-glowS)`}
        opacity="0.85"
      />
      <path d="M40 8a18 18 0 1 0 0 28 15 15 0 0 1 0-28z" fill={`url(#${id}-moon)`} />
    </g>
  )
}

function MoonDefs({ id }) {
  return (
    <defs>
      <linearGradient id={`${id}-moon`} x1="0.15" y1="0" x2="0.85" y2="1">
        <stop offset="0%" stopColor="#b6e6ff" />
        <stop offset="45%" stopColor="#6bbcff" />
        <stop offset="100%" stopColor="#2d7ee6" />
      </linearGradient>
      <filter id={`${id}-glowS`} x="-60%" y="-60%" width="220%" height="220%">
        <feGaussianBlur stdDeviation="2.8" />
      </filter>
    </defs>
  )
}

/* ---------------------------- Иконки ---------------------------- */

export function IconCloud({ size = 40 }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size}>
      <CloudDefs id="ic" />
      <CloudBody id="ic" />
    </svg>
  )
}

export function IconCloudMoon({ size = 44 }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size}>
      <CloudDefs id="icm" />
      <MoonDefs id="icm" />
      <MoonCrescent id="icm" x="3" y="-1" scale="1.02" />
      <CloudBody id="icm" />
    </svg>
  )
}

export function IconMoon({ size = 40 }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size}>
      <MoonDefs id="imn" />
      <MoonCrescent id="imn" x="-7" y="0" scale="1.2" />
      <g fill="#ffffff">
        <path d="M47 12l.95 2.4 2.4.95-2.4.95L47 18.7l-.95-2.4-2.4-.95 2.4-.95z" opacity="0.95" />
        <path d="M54 26.5l.68 1.7 1.7.68-1.7.68L54 31.3l-.68-1.7-1.7-.68 1.7-.68z" opacity="0.8" />
      </g>
    </svg>
  )
}

export function IconSun({ size = 40 }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size}>
      <defs>
        <radialGradient id="isn-g" cx="0.38" cy="0.32" r="0.75">
          <stop offset="0%" stopColor="#fff8b8" />
          <stop offset="45%" stopColor="#ffd23f" />
          <stop offset="100%" stopColor="#f39c00" />
        </radialGradient>
        <filter id="isn-glow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="2.4" />
        </filter>
      </defs>
      <g stroke="#ffcf33" strokeWidth="3.4" strokeLinecap="round">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
          <line key={a} x1="32" y1="8.5" x2="32" y2="15.5" transform={`rotate(${a} 32 32)`} />
        ))}
      </g>
      <circle cx="32" cy="32" r="15.5" fill="url(#isn-g)" filter="url(#isn-glow)" opacity="0.75" />
      <circle cx="32" cy="32" r="14.5" fill="url(#isn-g)" />
      <circle cx="27" cy="26.5" r="4.2" fill="#fff" opacity="0.4" />
    </svg>
  )
}

export function IconPartlyDay({ size = 40 }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size}>
      <CloudDefs id="ipd" />
      <defs>
        <radialGradient id="ipd-sun" cx="0.38" cy="0.32" r="0.75">
          <stop offset="0%" stopColor="#fff8b8" />
          <stop offset="45%" stopColor="#ffd23f" />
          <stop offset="100%" stopColor="#f39c00" />
        </radialGradient>
      </defs>
      <g stroke="#ffcf33" strokeWidth="3" strokeLinecap="round">
        {[-48, 0, 48].map((a) => (
          <line key={a} x1="43" y1="5" x2="43" y2="11" transform={`rotate(${a} 43 17)`} />
        ))}
      </g>
      <circle cx="43" cy="17" r="9.5" fill="url(#ipd-sun)" />
      <g transform="translate(-1 5) scale(0.95)">
        <CloudBody id="ipd" />
      </g>
    </svg>
  )
}

export function IconCloudy({ size = 40 }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size}>
      <CloudDefs id="icl" />
      <defs>
        <linearGradient id="icl-back" gradientUnits="userSpaceOnUse" x1="20" y1="6" x2="50" y2="34">
          <stop offset="0%" stopColor="#c3d5ee" />
          <stop offset="100%" stopColor="#7d97b8" />
        </linearGradient>
      </defs>
      <g transform="translate(13 -9) scale(0.72)" opacity="0.9">
        <CloudBody id="icl" fill="url(#icl-back)" highlight={false} />
      </g>
      <g transform="translate(0 7) scale(0.94)">
        <CloudBody id="icl" />
      </g>
    </svg>
  )
}

export function IconRain({ size = 40 }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size}>
      <CloudDefs id="irn" />
      <g transform="translate(0 -3) scale(0.93)">
        <CloudBody id="irn" />
      </g>
      <g stroke="#3f94ff" strokeWidth="3.8" strokeLinecap="round">
        <line x1="20" y1="45" x2="16" y2="55.5" />
        <line x1="30" y1="45" x2="26" y2="58" />
        <line x1="40" y1="45" x2="36" y2="55.5" />
        <line x1="49" y1="45" x2="45.5" y2="53" />
      </g>
    </svg>
  )
}

export function IconDrizzle({ size = 40 }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size}>
      <CloudDefs id="idz" />
      <g transform="translate(0 -4) scale(0.93)">
        <CloudBody id="idz" />
      </g>
      <g stroke="#5fa8ff" strokeWidth="3.2" strokeLinecap="round">
        <line x1="23" y1="47" x2="21" y2="53" />
        <line x1="32" y1="47" x2="30" y2="54" />
        <line x1="41" y1="47" x2="39" y2="53" />
      </g>
    </svg>
  )
}

export function IconSnow({ size = 40 }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size}>
      <defs>
        <linearGradient id="isn-snow" gradientUnits="userSpaceOnUse" x1="32" y1="10" x2="32" y2="54">
          <stop offset="0%" stopColor="#d6efff" />
          <stop offset="55%" stopColor="#7cc0ff" />
          <stop offset="100%" stopColor="#3f8fe8" />
        </linearGradient>
      </defs>
      <g stroke="url(#isn-snow)" strokeWidth="3.4" strokeLinecap="round" fill="none">
        {[0, 60, 120].map((a) => (
          <g key={a} transform={`rotate(${a} 32 32)`}>
            <line x1="32" y1="11" x2="32" y2="53" />
            <line x1="32" y1="18" x2="26" y2="24" />
            <line x1="32" y1="18" x2="38" y2="24" />
            <line x1="32" y1="46" x2="26" y2="40" />
            <line x1="32" y1="46" x2="38" y2="40" />
          </g>
        ))}
      </g>
    </svg>
  )
}

export function IconFog({ size = 40 }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size}>
      <CloudDefs id="ifg" />
      <g transform="translate(0 -4) scale(0.9)">
        <CloudBody id="ifg" />
      </g>
      <g stroke="#9fb8d8" strokeWidth="3.2" strokeLinecap="round" opacity="0.75">
        <line x1="15" y1="45" x2="47" y2="45" />
        <line x1="19" y1="52" x2="44" y2="52" />
      </g>
    </svg>
  )
}

export function IconThunder({ size = 40 }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size}>
      <CloudDefs id="ith" />
      <g transform="translate(0 -3) scale(0.92)">
        <CloudBody id="ith" fill="url(#ith-cloud)" />
      </g>
      <path d="M35 36l-11 15h7.6l-2.8 11 12-16.4h-7.6l2-9.6z" fill="#ffd93d" stroke="#f0a800" strokeWidth="1.2" strokeLinejoin="round" />
    </svg>
  )
}

const MAP = {
  sun: IconSun,
  'clear-night': IconMoon,
  'partly-day': IconPartlyDay,
  'partly-night': IconCloudMoon,
  cloudy: IconCloudy,
  fog: IconFog,
  drizzle: IconDrizzle,
  rain: IconRain,
  snow: IconSnow,
  thunder: IconThunder,
}

export function WeatherIcon({ name, size = 40 }) {
  const Cmp = MAP[name] || IconCloud
  return <Cmp size={size} />
}
