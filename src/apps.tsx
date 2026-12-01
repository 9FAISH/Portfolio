import { useEffect, useRef, useState, type ReactNode } from 'react'
import { awards, experience, photos, profile, type Project, type Report } from './content'
import { desktop, find, specOf, visible, type Node, type Spec } from './fs'
import { Icon } from './icons'

export type AppProps = { spec: Spec; open: (spec: Spec) => void; close: () => void; tap: boolean }

export function AppBody(props: AppProps) {
  const { spec } = props
  switch (spec.app) {
    case 'explorer': return <Explorer {...props} start={spec.path} />
    case 'notepad': return <textarea className="notepad" readOnly value={spec.text} spellCheck={false} />
    case 'report': return <Page><ReportDoc r={spec.report} /></Page>
    case 'project': return <Page><ProjectDoc p={spec.project} /></Page>
    case 'experience': return <Page><ExperienceDoc /></Page>
    case 'awards': return <Page><AwardsDoc open={props.open} /></Page>
    case 'photo': return <PhotoViewer index={spec.index} open={props.open} />
    case 'browser': return <Browser />
    case 'cmd': return <Cmd {...props} />
    case 'welcome': return <Welcome open={props.open} tap={props.tap} />
    case 'crash': return <Crash close={props.close} />
    case 'dialog':
      return (
        <div className="crash">
          <p className="dialog-text">{spec.text}</p>
          <div className="crash-actions"><button onClick={props.close} autoFocus>OK</button></div>
        </div>
      )
  }
}

function Explorer({ start, open, tap }: AppProps & { start: string }) {
  const [path, setPath] = useState(start)
  const [selected, setSelected] = useState<string>()
  const folder = find(path) ?? desktop
  const go = (child: Node) => {
    const childPath = `${path}/${child.name}`
    if (child.children) { setPath(childPath); setSelected(undefined) } else open(specOf(child, childPath))
  }
  const items = (folder.children ?? []).filter(visible)
  const up = path.includes('/') ? path.slice(0, path.lastIndexOf('/')) : undefined
  return (
    <div className="explorer">
      <div className="explorer-bar">
        <button disabled={!up} onClick={() => up && setPath(up)} aria-label="Up one level">⬆</button>
        <div className="address">{path.split('/').join('  ▸  ')}</div>
      </div>
      <div className="explorer-main">
        <nav className="explorer-nav">
          {['Desktop', 'Desktop/Bug Bounty Reports', 'Desktop/Projects', 'Desktop/Pictures', 'Desktop/Downloads', 'Desktop/Recycle Bin'].map((p) => (
            <button key={p} className={p === path ? 'on' : ''} onClick={() => setPath(p)}>
              <Icon name={find(p)!.icon} size={16} /> {p.split('/').pop()}
            </button>
          ))}
        </nav>
        <div className="explorer-list has-scrollbar">
          <table>
            <thead>
              <tr><th>Name</th>{folder.columns?.map((c) => <th key={c}>{c}</th>)}</tr>
            </thead>
            <tbody>
              {items.map((n) => (
                <tr
                  key={n.name}
                  className={selected === n.name ? 'highlighted' : ''}
                  onClick={() => (tap ? go(n) : setSelected(n.name))}
                  onDoubleClick={() => go(n)}
                  onKeyDown={(e) => e.key === 'Enter' && go(n)}
                  tabIndex={0}
                >
                  <td><span className="cell-name"><Icon name={n.icon} size={16} />{n.name}</span></td>
                  {folder.columns?.map((c, i) => <td key={c}>{n.details?.[i]}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="status-bar"><p className="status-bar-field">{items.length} items</p></div>
    </div>
  )
}

const Page = ({ children }: { children: ReactNode }) => (
  <div className="wordpad has-scrollbar"><article className="page">{children}</article></div>
)

function ReportDoc({ r }: { r: Report }) {
  return (
    <>
      <p className={`sev sev-${r.severity.toLowerCase()}`}>{r.severity}{r.cvss ? ` · CVSS ${r.cvss}` : ''}</p>
      <h1>{r.title}</h1>
      <p className="meta">{[r.program, r.sector, r.weakness].filter(Boolean).join(' · ')}</p>
      {r.platform && <p className="meta">Reported on {r.platform}{r.reported ? `, ${r.reported}` : ''}</p>}
      <h2>What I found</h2>
      <p>{r.summary}</p>
      {r.impact && <><h2>Impact</h2><p>{r.impact}</p></>}
      <h2>Attack chain</h2>
      <ol className="chain">{r.chain.map((s) => <li key={s}>{s}</li>)}</ol>
      <p className="note">Hosts, endpoints and request details are left out on purpose.</p>
    </>
  )
}

function ProjectDoc({ p }: { p: Project }) {
  return (
    <>
      <h1>{p.name}</h1>
      <p className="lead">{p.tagline}</p>
      <p className="meta">{p.when}</p>
      {p.recognition && <p className="ribbon">🏆 {p.recognition}</p>}
      <ul>{p.what.map((w) => <li key={w}>{w}</li>)}</ul>
      <p className="tags">{p.stack.map((s) => <span key={s}>{s}</span>)}</p>
    </>
  )
}

function ExperienceDoc() {
  return (
    <>
      <h1>Experience</h1>
      {experience.map((r) => (
        <section key={r.title + r.dates}>
          <h2>{r.title}</h2>
          <p className="meta">{r.org} · {r.type} · {r.dates}</p>
          <ul>{r.points.map((p) => <li key={p}>{p}</li>)}</ul>
        </section>
      ))}
    </>
  )
}

function AwardsDoc({ open }: { open: (s: Spec) => void }) {
  return (
    <>
      <h1>Awards & Certificates</h1>
      <div className="thumbs">
        {photos.map((p, index) => (
          <button key={p.id} onClick={() => open({ app: 'photo', index })} title={p.title}>
            <img src={p.src} alt={p.title} />
          </button>
        ))}
      </div>
      <ul className="awards">
        {awards.map((a) => (
          <li key={a.title}>
            <Icon name="award" size={32} />
            <div>
              <strong>{a.title}</strong>
              <span className="meta">{a.year} · {a.by}{a.note ? ` · ${a.note}` : ''}</span>
              {a.photo && (
                <button className="photo-link" onClick={() => open({ app: 'photo', index: photos.findIndex((p) => p.id === a.photo) })}>
                  View photo
                </button>
              )}
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}

function Browser() {
  return (
    <div className="browser">
      <div className="browser-bar"><span className="lock">🔒</span><div className="address">https://faris.contact/</div></div>
      <div className="browser-page has-scrollbar">
        <h1>Let’s talk.</h1>
        <p>Security research, product security, or a vulnerability to coordinate.</p>
        <p className="links">
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ›</a>
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub ›</a>
          <a href={profile.instagram} target="_blank" rel="noreferrer">Instagram ›</a>
        </p>
        <p className="meta">{profile.name} · {profile.headline} · {profile.location}</p>
      </div>
    </div>
  )
}

// Personal answers for the classic network commands. Every hop is a real step from LinkedIn.
const IPCONFIG = [
  'Windows IP Configuration',
  '',
  'Ethernet adapter Faris:',
  '',
  '   Connection-specific DNS Suffix . : doo',
  '   Role . . . . . . . . . . . . . . : Product Security & AI Engineer',
  '   Location . . . . . . . . . . . . : Bahrain',
  '   IPv4 Address . . . . . . . . . . : 127.0.0.1  (there is no place like home)',
  `   Default Gateway . . . . . . . . . : ${profile.linkedin.replace('https://www.', '')}`,
]

const TRACERT = [
  'Tracing route to faris [DOO]',
  'over a maximum of 30 hops:',
  '',
  '  1   2012 ms  VAIO-VGN-NW         first laptop. "broke" it, was fixing it',
  '  2   2021 ms  FIRST-WEB-PAGE      recreated one from a YouTube tutorial, kept building',
  '  3   2025 ms  NCST                cybersecurity diploma, PJPT + PWPA',
  '  4   2025 ms  NGN-INTERNATIONAL   SOC analyst intern',
  '  5   2025 ms  DEFCON-AICS         1st place, Space Cybersecurity Hackathon',
  '  6   2026 ms  URBANSOFT           software tester / penetration tester',
  '  7   2026 ms  DOO                 product security & AI engineer  <- here',
  '',
  'Trace complete.',
]

const NETSTAT = [
  'Active Connections',
  '',
  '  Proto  Local Address   Foreign Address               State',
  '  TCP    faris:443       doo:security-control-plane    ESTABLISHED',
  '  TCP    faris:8000      doo:bahraini-voice-agents     ESTABLISHED',
  '  TCP    faris:31337     bug-bounty-programs:*         LISTENING',
  '  TCP    faris:1337      ctf-competitions:*            LISTENING',
  '  TCP    faris:80        linkedin.com:443              LISTENING   (say hi)',
]

const walk = (n: Node, path = n.name): [Node, string][] =>
  [[n, path] as [Node, string]].concat((n.children ?? []).flatMap((c) => walk(c, `${path}/${c.name}`)))

function Cmd({ open, close }: AppProps) {
  const [lines, setLines] = useState(['Microsoft Windows [Version 6.1.7600]', '', 'Type "help" for commands.', ''])
  const input = useRef<HTMLInputElement>(null)
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => { box.current!.scrollTop = box.current!.scrollHeight }, [lines])

  const lookup = (arg: string) => {
    const q = arg.toLowerCase()
    return walk(desktop).find(([n]) => n.name.toLowerCase() === q || n.name.toLowerCase().replace(/\.\w+$/, '') === q)
  }
  const run = (raw: string) => {
    const [cmd = '', ...rest] = raw.trim().split(/\s+/)
    const arg = rest.join(' ')
    const out: string[] = []
    switch (cmd.toLowerCase()) {
      case '': break
      case 'help': out.push('dir           list the desktop', 'type <file>   print a text file', 'start <name>  open anything', 'whoami        who is this', 'ipconfig      network settings', 'tracert faris how I got here', 'netstat       what I am connected to', 'cls           clear', 'exit          close'); break
      case 'ipconfig': out.push(...IPCONFIG); break
      case 'netstat': out.push(...NETSTAT); break
      case 'tracert':
        if (!arg) out.push('Usage: tracert <target>   (try: tracert faris)')
        else if (arg.toLowerCase() === 'faris') out.push(...TRACERT)
        else out.push(`Unable to resolve target system name ${arg}.`)
        break
      case 'whoami': out.push(`vaio\\faris  ·  ${profile.headline}`); break
      case 'dir': {
        const all = /^\/a/i.test(arg) // `dir /a` also lists hidden files, like real Windows
        out.push(...desktop.children!.filter((n) => all || visible(n)).map((n) => `${n.children ? '<DIR>   ' : '        '} ${n.name}`))
        break
      }
      case 'ls': out.push(`'ls' is not recognized as an internal or external command.`, 'Wrong OS, right instinct. On Windows it is dir, and the good stuff hides behind a switch.'); break
      case 'type': {
        const hit = lookup(arg)?.[0]
        out.push(hit?.open?.app === 'notepad' ? hit.open.text : `The system cannot find the file specified.`)
        break
      }
      case 'start': {
        const hit = lookup(arg)
        if (hit) open(specOf(hit[0], hit[1]))
        else out.push(`Windows cannot find '${arg}'.`)
        break
      }
      case 'cls': setLines([]); return
      case 'exit': close(); return
      default: out.push(`'${cmd}' is not recognized as an internal or external command,`, 'operable program or batch file.')
    }
    setLines((l) => [...l, `C:\\Users\\Faris>${raw}`, ...out, ''])
  }

  return (
    <div className="cmd" ref={box} onClick={() => input.current?.focus()}>
      {lines.map((l, i) => <pre key={i}>{l}</pre>)}
      <form onSubmit={(e) => { e.preventDefault(); run(input.current!.value); input.current!.value = '' }}>
        <label>C:\Users\Faris&gt;</label>
        <input ref={input} autoFocus spellCheck={false} autoComplete="off" aria-label="Command" />
      </form>
    </div>
  )
}

function Welcome({ open, tap }: { open: (s: Spec) => void; tap: boolean }) {
  const tiles: [string, string, Spec][] = [
    ['Who I am', 'About Me.txt', specOf(find('Desktop/About Me.txt')!, 'Desktop/About Me.txt')],
    ['Bug bounty reports', '18 critical, high and medium findings', { app: 'explorer', path: 'Desktop/Bug Bounty Reports' }],
    ['Projects', 'WARD, SentinelSecure, RouterPenTest…', { app: 'explorer', path: 'Desktop/Projects' }],
    ['Experience', 'DOO, Urbansoft, NGN', { app: 'experience' }],
    ['Awards', 'Hackathons, CTFs, certifications', { app: 'awards' }],
    ['Contact', 'LinkedIn, GitHub and Instagram', { app: 'browser' }],
  ]
  return (
    <div className="welcome">
      <header>
        <p className="kicker">{profile.name} · {profile.headline}</p>
        <h1>They said I broke this laptop.<br />I was trying to fix it.</h1>
      </header>
      <div className="tiles">
        {tiles.map(([t, sub, s]) => (
          <button key={t} onClick={() => open(s)}><strong>{t}</strong><span>{sub}</span></button>
        ))}
      </div>
      <p className="hint">Or {tap ? 'tap' : 'double-click'} anything on the desktop and look around.</p>
    </div>
  )
}

function Crash({ close }: { close: () => void }) {
  return (
    <div className="crash">
      <p className="crash-title">Fortnite has stopped working</p>
      <p>A problem caused the program to stop working correctly. This laptop is from 2009. It tried its best.</p>
      <p className="quote">“One day I tried to install Fortnite on it. It was super glitchy.”</p>
      <div className="crash-actions"><button onClick={close}>Close program</button></div>
    </div>
  )
}

// Next/previous reopen the same window on another photo, so its title follows along.
function PhotoViewer({ index: i, open }: { index: number; open: (s: Spec) => void }) {
  const n = photos.length
  const step = (d: number) => open({ app: 'photo', index: (i + d + n) % n })
  const p = photos[i]
  return (
    <div
      className="photo-viewer"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1) }}
    >
      <div className="photo-menu"><span>File</span><span>Print</span><span>E-mail</span><span>Open</span></div>
      <div className="photo-stage"><img src={p.src} alt={`${p.title}. ${p.caption}`} /></div>
      <div className="photo-caption"><strong>{p.title}</strong> {p.caption}</div>
      <div className="photo-controls">
        <button onClick={() => step(-1)} aria-label="Previous photo">◀</button>
        <span>{i + 1} of {n}</span>
        <button onClick={() => step(1)} aria-label="Next photo">▶</button>
      </div>
    </div>
  )
}
