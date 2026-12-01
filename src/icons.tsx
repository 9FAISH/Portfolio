import type { ReactNode } from 'react'
import { win7 } from './assets'

// Original icons drawn for this site, in the spirit of 2009-era desktop icons.
type Drawn = 'folder' | 'text' | 'report' | 'doc' | 'award' | 'globe' | 'cmd' | 'exe' | 'bin' | 'welcome' | 'image'
// App and special-folder icons have no drawing of their own; they fall back to the nearest one.
const alias = { notepad: 'text', wordpad: 'doc', ie: 'globe', photoviewer: 'image', desktop: 'folder', downloads: 'folder', pictures: 'folder' } as const
export type IconName = Drawn | keyof typeof alias

const paths: Record<Drawn, ReactNode> = {
  folder: (
    <>
      <defs>
        <linearGradient id="fo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fde68a" /><stop offset="1" stopColor="#e0a526" /></linearGradient>
      </defs>
      <path d="M4 12a3 3 0 0 1 3-3h11l4 4h19a3 3 0 0 1 3 3v22a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z" fill="#c98a12" />
      <rect x="7" y="15" width="34" height="18" rx="1" fill="#fff" opacity=".9" />
      <path d="M4 19a3 3 0 0 1 3-3h34a3 3 0 0 1 3 3v19a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z" fill="url(#fo)" />
    </>
  ),
  text: (
    <>
      <path d="M10 4h20l8 8v32H10z" fill="#fff" stroke="#8b9bb0" />
      <path d="M30 4v8h8" fill="#e6edf5" stroke="#8b9bb0" />
      {[18, 23, 28, 33, 38].map((y) => <rect key={y} x="15" y={y} width="18" height="1.6" fill="#7d8b9c" />)}
    </>
  ),
  report: (
    <>
      <path d="M8 4h20l8 8v32H8z" fill="#fff" stroke="#8b9bb0" />
      <path d="M28 4v8h8" fill="#e6edf5" stroke="#8b9bb0" />
      {[17, 22, 27].map((y) => <rect key={y} x="13" y={y} width="16" height="1.6" fill="#7d8b9c" />)}
      <path d="M33 26l10 4v6c0 6-4.5 9-10 11-5.5-2-10-5-10-11v-6z" fill="#c62828" stroke="#7f1212" />
      <path d="M33 31v7m0 3v1" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
    </>
  ),
  doc: (
    <>
      <path d="M10 4h20l8 8v32H10z" fill="#fff" stroke="#7a98c0" />
      <path d="M30 4v8h8" fill="#dbe8f7" stroke="#7a98c0" />
      <rect x="14" y="16" width="20" height="4" fill="#3b78c6" />
      {[24, 28, 32, 36].map((y) => <rect key={y} x="14" y={y} width="20" height="1.6" fill="#8aa6c9" />)}
    </>
  ),
  award: (
    <>
      <path d="M16 4h6l4 14h-6zM32 4h-6l-4 14h6z" fill="#2f6fbf" />
      <circle cx="24" cy="30" r="13" fill="#f2c94c" stroke="#b7862a" strokeWidth="2" />
      <circle cx="24" cy="30" r="8.5" fill="none" stroke="#fff3c4" strokeWidth="1.5" />
      <path d="M24 24l1.8 3.8 4.2.5-3.1 2.8.9 4.1-3.8-2.1-3.8 2.1.9-4.1-3.1-2.8 4.2-.5z" fill="#fff8dc" />
    </>
  ),
  globe: (
    <>
      <defs>
        <radialGradient id="gl" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#bfe6ff" /><stop offset="1" stopColor="#1d6fc4" /></radialGradient>
      </defs>
      <circle cx="24" cy="24" r="19" fill="url(#gl)" stroke="#124f8f" />
      <path d="M5 24h38M24 5c-7 6-7 32 0 38M24 5c7 6 7 32 0 38M9 14h30M9 34h30" fill="none" stroke="#e8f6ff" strokeWidth="1.4" opacity=".8" />
    </>
  ),
  cmd: (
    <>
      <rect x="4" y="8" width="40" height="32" rx="2" fill="#1b1b1b" stroke="#777" />
      <rect x="4" y="8" width="40" height="6" rx="2" fill="#4a7fc1" />
      <path d="M10 22l6 4-6 4" fill="none" stroke="#d6d6d6" strokeWidth="2.4" />
      <rect x="19" y="29" width="10" height="2.4" fill="#d6d6d6" />
    </>
  ),
  exe: (
    <>
      <rect x="6" y="10" width="36" height="30" rx="3" fill="#e9eef4" stroke="#7d8b9c" />
      <rect x="6" y="10" width="36" height="7" rx="3" fill="#6a5acd" />
      <path d="M24 21v12m-5-5l5 5 5-5" fill="none" stroke="#6a5acd" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  bin: (
    <>
      <path d="M11 12h26l-3 32H14z" fill="#d9e4ee" stroke="#71849a" />
      <ellipse cx="24" cy="12" rx="14" ry="3.5" fill="#eef4f9" stroke="#71849a" />
      <path d="M18 18l1 22M24 18v22M30 18l-1 22" stroke="#9fb1c3" />
      <path d="M17 6h10l3 5H15z" fill="#fff" stroke="#8b9bb0" transform="rotate(-12 22 8)" />
    </>
  ),
  image: (
    <>
      <rect x="5" y="9" width="38" height="30" rx="2" fill="#fff" stroke="#7d8b9c" />
      <rect x="8" y="12" width="32" height="24" fill="#8fd0ff" />
      <circle cx="32" cy="18" r="3.5" fill="#ffe066" />
      <path d="M8 36l10-12 7 8 5-5 10 9z" fill="#3f9b4a" />
    </>
  ),
  welcome: (
    <>
      <circle cx="24" cy="24" r="19" fill="#2e8b57" stroke="#1d5e3a" />
      <path d="M24 12l3.6 7.6 8.4 1-6.2 5.8 1.6 8.3L24 30.6l-7.4 4.1 1.6-8.3-6.2-5.8 8.4-1z" fill="#fff" />
    </>
  ),
}

export function Icon({ name, size = 48 }: { name: IconName; size?: number }) {
  const real = win7(`icons/${name}`)
  if (real) return <img src={real} width={size} height={size} alt="" draggable={false} />
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      {paths[name in alias ? alias[name as keyof typeof alias] : (name as Drawn)]}
    </svg>
  )
}
