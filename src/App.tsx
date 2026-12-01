import { useEffect, useRef, useState } from 'react'
import { AppBody } from './apps'
import { doo, profile } from './content'
import { describe, desktop, specOf, visible, type Spec } from './fs'
import { win7 } from './assets'
import { Icon } from './icons'
// shortcut: Ogg Vorbis only (the source file); older Safari stays silent. Add an .mp3 copy if that matters.
import startupSound from './assets/sounds/startup.ogg'

const bg = (name: string) => { const u = win7(name); return u ? { backgroundImage: `url(${u})` } : undefined }

type Win = { id: number; spec: Spec; x: number; y: number; w: number; h: number; z: number; min: boolean; max: boolean }
type Phase = 'boot' | 'login' | 'welcome' | 'desktop' | 'shutdown' | 'off'

const sizes: Partial<Record<Spec['app'], [number, number]>> = {
  explorer: [900, 460], notepad: [560, 430], photo: [760, 600], dialog: [430, 200], browser: [620, 380], cmd: [660, 380], welcome: [660, 440], crash: [430, 210],
}
const centered: Spec['app'][] = ['welcome', 'crash', 'dialog']
const TASKBAR = 40

const tap = matchMedia('(pointer: coarse)').matches
// Phones (and phones turned sideways) get full-screen windows.
const narrow = () => innerWidth < 760 || innerHeight < 500

export default function App() {
  const [phase, setPhase] = useState<Phase>('off')
  const [visited, setVisited] = useState(false) // off screen says hello first, goodbye after a visit
  const [wins, setWins] = useState<Win[]>([])
  const [startOpen, setStartOpen] = useState(false)
  const [glitch, setGlitch] = useState<'small' | 'big'>()
  const [menu, setMenu] = useState<{ x: number; y: number }>()

  useEffect(() => {
    if (!menu) return
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(undefined)
    addEventListener('keydown', esc)
    return () => removeEventListener('keydown', esc)
  }, [menu])
  const nextId = useRef(1)
  const press = useRef<number>(undefined)

  // Windows 7 played its startup sound as the login screen appeared. Browsers block sound
  // before the visitor's first click, so if that try is blocked, it plays on the login click.
  const chimed = useRef(false)
  const chime = () => {
    if (chimed.current) return
    chimed.current = true
    new Audio(startupSound).play().catch(() => { chimed.current = false })
  }
  useEffect(() => {
    if (phase === 'boot') chimed.current = false
    if (phase === 'login') chime()
  }, [phase])
  const topZ = useRef(10)

  const flash = (kind: 'small' | 'big', ms: number, then?: () => void) => {
    setGlitch(kind)
    setTimeout(() => { setGlitch(undefined); then?.() }, ms)
  }

  // The old laptop hiccups every ~30s while you use it.
  useEffect(() => {
    if (phase !== 'desktop' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let t: number
    const loop = () => { t = setTimeout(() => { flash('small', 350); loop() }, 25000 + Math.random() * 15000) }
    loop()
    return () => clearTimeout(t)
  }, [phase])

  useEffect(() => {
    const next: Partial<Record<Phase, [Phase, number]>> = { boot: ['login', 2800], welcome: ['desktop', 1400], shutdown: ['off', 1800] }
    const step = next[phase]
    if (!step) return
    const t = setTimeout(() => setPhase(step[0]), step[1])
    return () => clearTimeout(t)
  }, [phase])

  useEffect(() => {
    if (phase === 'desktop') open({ app: 'welcome' })
    if (phase === 'off') setWins([])
    if (phase === 'desktop') setVisited(true)
  }, [phase])

  const focus = (id: number) =>
    setWins((ws) => ws.map((w) => (w.id === id ? { ...w, z: ++topZ.current, min: false } : w)))
  const patch = (id: number, p: Partial<Win>) => setWins((ws) => ws.map((w) => (w.id === id ? { ...w, ...p } : w)))
  const close = (id: number) => setWins((ws) => ws.filter((w) => w.id !== id))

  function open(spec: Spec, glitched = false) {
    setStartOpen(false)
    if (spec.app === 'crash' && !glitched) return flash('small', 600, () => open(spec, true))
    const key = describe(spec).key
    setWins((ws) => {
      const hit = ws.find((w) => describe(w.spec).key === key)
      if (hit) return ws.map((w) => (w === hit ? { ...w, spec, z: ++topZ.current, min: false } : w))
      const [w0, h0] = sizes[spec.app] ?? [700, 520]
      const w = Math.min(w0, innerWidth - 20)
      const h = Math.min(h0, innerHeight - TASKBAR - 20)
      const n = ws.length % 8
      const x = Math.max(0, Math.min(centered.includes(spec.app) ? (innerWidth - w) / 2 : 140 + n * 28, innerWidth - w)) // never off the right edge
      const y = Math.max(0, Math.min(centered.includes(spec.app) ? (innerHeight - TASKBAR - h) / 2 : 30 + n * 28, innerHeight - TASKBAR - h)) // never under the taskbar
      return [...ws, { id: nextId.current++, spec, x, y, w, h, z: ++topZ.current, min: false, max: narrow() }]
    })
  }

  if (phase === 'boot') return <Boot />
  if (phase === 'login' || phase === 'welcome') return <Login welcome={phase === 'welcome'} onLogin={() => { chime(); setPhase('welcome') }} />
  if (phase === 'shutdown') return <div className="screen-msg"><Spinner />Shutting down…</div>
  if (phase === 'off') return <Off goodbye={visited} onPower={() => setPhase('boot')} />

  const activeId = wins.filter((w) => !w.min).sort((a, b) => b.z - a.z)[0]?.id

  return (
    <div
      className={`desktop${glitch ? ` glitch-${glitch}` : ''}${win7('wallpaper') ? ' real' : ''}`}
      style={bg('wallpaper')}
      onPointerDown={(e) => {
        setStartOpen(false)
        setMenu(undefined)
        // iPhones and iPads never send a right-click: a long press on the desktop opens the menu instead.
        if (e.pointerType !== 'mouse' && !(e.target as HTMLElement).closest('.window, .taskbar, .start, .ctx, .dicon, .sticky')) {
          const { clientX: x, clientY: y } = e
          press.current = window.setTimeout(() => setMenu({ x: Math.min(x, innerWidth - 200), y: Math.min(y, innerHeight - TASKBAR - 190) }), 550)
        }
      }}
      onPointerUp={() => clearTimeout(press.current)}
      onPointerMove={() => clearTimeout(press.current)}
      onPointerCancel={() => clearTimeout(press.current)}
      onContextMenu={(e) => {
        if ((e.target as HTMLElement).closest('.window, .taskbar, .start, .ctx')) return
        e.preventDefault()
        setStartOpen(false)
        setMenu({ x: Math.min(e.clientX, innerWidth - 200), y: Math.min(e.clientY, innerHeight - TASKBAR - 190) })
      }}
    >
      <aside className="sticky" aria-label="Sticky note" tabIndex={0}>
        <div className="sticky-bar" aria-hidden="true"><span>+</span><span>×</span></div>
        <div className="sticky-text">{['Currently:', profile.headline, '', ...doo.current.slice(0, 2).map((d) => d.split(':')[0])].join('\n')}</div>
        <span className="sticky-grip" aria-hidden="true" />
      </aside>
      <DesktopIcons open={open} />
      {wins.map((w) => (
        <Window key={w.id} win={w} active={w.id === activeId} focus={() => focus(w.id)} patch={(p) => patch(w.id, p)} close={() => close(w.id)} open={open} />
      ))}
      {menu && <ContextMenu at={menu} close={() => setMenu(undefined)} open={open} refresh={() => flash('small', 350)} />}
      {startOpen && <StartMenu open={open} shutDown={() => { setStartOpen(false); flash('big', 2200, () => setPhase('shutdown')) }} />}
      <Taskbar
        wins={wins}
        activeId={activeId}
        startOpen={startOpen}
        toggleStart={() => setStartOpen((s) => !s)}
        clickTask={(w) => (w.id === activeId ? patch(w.id, { min: true }) : focus(w.id))}
        showDesktop={() => setWins((ws) => ws.map((w) => ({ ...w, min: !ws.every((v) => v.min) })))}
      />
    </div>
  )
}

// The desktop's right-click menu. Most items answer with a small joke.
function ContextMenu({ at, close, open, refresh }: { at: { x: number; y: number }; close: () => void; open: (s: Spec) => void; refresh: () => void }) {
  const say = (title: string, text: string) => () => { close(); open({ app: 'dialog', title, text }) }
  const item = (label: string, onClick?: () => void, divider = false) => (
    <li role="menuitem" className={divider ? 'has-divider' : undefined} aria-disabled={onClick ? undefined : true}>
      <button onClick={onClick}>{label}</button>
    </li>
  )
  return (
    <ul role="menu" className="ctx" style={{ left: at.x, top: at.y }} onPointerDown={(e) => e.stopPropagation()}>
      {item('Refresh', () => { close(); refresh() }, true)}
      {item('Paste')}
      {item('New folder', say('Access is denied', "You can look around, but you can't change anything on this laptop.\n\nYou're welcome to try harder, though. Have you tried the Command Prompt?"), true)}
      {item('Screen resolution', say('Screen Resolution', '1366 × 768 (Recommended)\n\nThe 15.5" screen on the VAIO VGN-NW. It was the best we had.'))}
      {item('Gadgets', say('Desktop Gadgets', 'Microsoft retired desktop gadgets in 2012 after security flaws were found in them.\n\nAs a security engineer, I approve.'))}
      {item('Personalize', say('Personalization', 'Personalization is locked.\n\nThis laptop stays exactly the way it was.'))}
    </ul>
  )
}

function DesktopIcons({ open }: { open: (s: Spec) => void }) {
  const [sel, setSel] = useState<string>()
  return (
    <div className="icons" onPointerDown={(e) => e.target === e.currentTarget && setSel(undefined)}>
      {desktop.children!.filter(visible).map((n) => {
        const go = () => open(specOf(n, `Desktop/${n.name}`))
        return (
          <button
            key={n.name}
            className={`dicon${sel === n.name ? ' sel' : ''}`}
            onClick={() => (tap ? go() : setSel(n.name))}
            onDoubleClick={go}
            onKeyDown={(e) => e.key === 'Enter' && go()}
          >
            <Icon name={n.icon} />
            <span>{n.name}</span>
          </button>
        )
      })}
    </div>
  )
}

type WinProps = { win: Win; active: boolean; focus: () => void; patch: (p: Partial<Win>) => void; close: () => void; open: (s: Spec) => void }

function Window({ win, active, focus, patch, close, open }: WinProps) {
  const { title, icon } = describe(win.spec)
  const startDrag = (e: React.PointerEvent) => {
    if (win.max || (e.target as HTMLElement).closest('button')) return
    const ox = e.clientX - win.x
    const oy = e.clientY - win.y
    const el = e.currentTarget as HTMLElement
    el.setPointerCapture(e.pointerId)
    const move = (m: PointerEvent) =>
      patch({ x: m.clientX - ox, y: Math.max(0, Math.min(m.clientY - oy, innerHeight - TASKBAR - 30)) })
    const up = () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up) }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerup', up)
  }
  const style = win.max
    ? { left: 0, top: 0, width: '100%', height: `calc(100% - ${TASKBAR}px)`, zIndex: win.z }
    : { left: win.x, top: win.y, width: win.w, height: win.h, zIndex: win.z }
  return (
    <section
      className={`window glass app-${win.spec.app}${active ? ' active' : ''}${win.max ? ' max' : ''}`}
      style={{ ...style, display: win.min ? 'none' : undefined }}
      onPointerDown={(e) => { e.stopPropagation(); focus() }}
      aria-label={title}
    >
      <div className="title-bar" onPointerDown={startDrag} onDoubleClick={() => !narrow() && patch({ max: !win.max })}>
        <div className="title-bar-text"><Icon name={icon} size={16} />{title}</div>
        <div className="title-bar-controls">
          <button aria-label="Minimize" onClick={() => patch({ min: true })} />
          <button aria-label={win.max ? 'Restore' : 'Maximize'} disabled={narrow()} onClick={() => patch({ max: !win.max })} />
          <button aria-label="Close" onClick={close} />
        </div>
      </div>
      <div className="window-body">
        <AppBody spec={win.spec} open={open} close={close} tap={tap} />
      </div>
    </section>
  )
}

function Taskbar({ wins, activeId, startOpen, toggleStart, clickTask, showDesktop }: {
  wins: Win[]; activeId?: number; startOpen: boolean; toggleStart: () => void; clickTask: (w: Win) => void; showDesktop: () => void
}) {
  const now = useNow()
  return (
    <div className="taskbar" onPointerDown={(e) => e.stopPropagation()}>
      <button className={`orb${startOpen ? ' on' : ''}${win7('orb') ? ' real' : ''}`} onClick={toggleStart} aria-label="Start">
        {win7('orb') ? <img src={win7('orb')} alt="" draggable={false} /> : win7('flag') ? <img className="flag" src={win7('flag')} alt="" draggable={false} /> : 'F'}
      </button>
      <div className="tasks">
        {wins.map((w) => {
          const { title, icon } = describe(w.spec)
          return (
            <button key={w.id} className={`task${w.id === activeId ? ' on' : ''}`} onClick={() => clickTask(w)} title={title}>
              <Icon name={icon} size={22} /><span>{title}</span>
            </button>
          )
        })}
      </div>
      <div className="tray">
        <span>{now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}</span>
        <span>{now.toLocaleDateString()}</span>
      </div>
      <button className="show-desktop" onClick={showDesktop} aria-label="Show desktop" title="Show desktop" />
    </div>
  )
}

function StartMenu({ open, shutDown }: { open: (s: Spec) => void; shutDown: () => void }) {
  const left = desktop.children!.filter((n) => visible(n) && n.name !== 'Recycle Bin' && n.name !== 'Downloads')
  const right: [string, Spec][] = [
    ['Faris', { app: 'welcome' }],
    ['Documents', { app: 'explorer', path: 'Desktop' }],
    ['Bug Bounty Reports', { app: 'explorer', path: 'Desktop/Bug Bounty Reports' }],
    ['Projects', { app: 'explorer', path: 'Desktop/Projects' }],
    ['Downloads', { app: 'explorer', path: 'Desktop/Downloads' }],
    ['Command Prompt', { app: 'cmd' }],
  ]
  return (
    <div className="start" onPointerDown={(e) => e.stopPropagation()}>
      <div className="start-left">
        {left.map((n) => (
          <button key={n.name} onClick={() => open(specOf(n, `Desktop/${n.name}`))}>
            <Icon name={n.icon} size={32} />{n.name}
          </button>
        ))}
      </div>
      <div className="start-right">
        <Avatar />
        {right.map(([label, s]) => <button key={label} onClick={() => open(s)}>{label}</button>)}
        <button className="shutdown" onClick={shutDown}>Shut down</button>
      </div>
    </div>
  )
}

// Windows 7's default user picture (the orange flower) when present, else initials.
const Avatar = ({ big = false }: { big?: boolean }) => (
  <span className={`avatar${big ? ' big' : ''}`}>
    {win7('user') ? <img src={win7('user')} alt="" draggable={false} /> : 'FM'}
  </span>
)

function useNow() {
  const [now, setNow] = useState(new Date())
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 15000)
    return () => clearInterval(t)
  }, [])
  return now
}

const Spinner = () => <span className="spinner" aria-hidden="true" />

function Boot() {
  return (
    <div className="boot">
      {win7('boot-logo') ?? win7('flag') ? <img className="boot-logo" src={win7('boot-logo') ?? win7('flag')} alt="" /> : <div className="boot-glow" />}
      <p>Starting Windows</p>
    </div>
  )
}

function Login({ welcome, onLogin }: { welcome: boolean; onLogin: () => void }) {
  return (
    <div className={`login${win7('login-background') ? ' real' : ''}`} style={bg('login-background')}>
      {welcome ? (
        <p className="login-welcome"><Spinner />Welcome</p>
      ) : (
        <button className="user-tile" onClick={onLogin} autoFocus>
          <Avatar big />
          <span>{profile.name.split(' ')[0]}</span>
          <small>{tap ? 'Tap' : 'Click'} to log in</small>
        </button>
      )}
      <p className="login-brand">
        {win7('logo') ? <img src={win7('logo')} alt="Windows 7" /> : win7('flag') && <span className="wordmark"><img src={win7('flag')} alt="" />Windows 7</span>}
        Sony VAIO VGN-NW · my first laptop
      </p>
    </div>
  )
}

function Off({ goodbye, onPower }: { goodbye: boolean; onPower: () => void }) {
  return (
    <div className={`off${goodbye ? ' goodbye' : ''}`}>
      <div className="off-center">
        <button className="power" onClick={onPower} aria-label="Turn on" autoFocus>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v8" /><path d="M6.4 6.6a8 8 0 1 0 11.2 0" /></svg>
        </button>
        <p className="off-title">{goodbye ? 'Thanks for stopping by.' : 'Press the power button'}</p>
        <p className="off-hint">{goodbye ? 'Press it again to start over' : tap ? 'Tap the button to start' : 'or press Enter'}</p>
      </div>
      <p className="off-brand"><span className="standby" aria-hidden="true" />VAIO<em>VGN-NW · my first laptop</em></p>
      <p className="off-links">
        <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
      </p>
    </div>
  )
}
